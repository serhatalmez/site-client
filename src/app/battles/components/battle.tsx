"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Cases } from "@/app/battles/components/cases";
import { Game } from "@/app/battles/components/game";
import { Box } from "@/components/box";
import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Icons } from "@/constants/icons";
import { useBattleContext } from "@/contexts/BattleContext";
import { useSocketContext } from "@/contexts/SocketContext";
import { useAppStore } from "@/features/app/store";
import { EBattlePlayerMode } from "@/features/battles/constants";
import type {
  IBattleUser,
  ICase,
  ICaseBattle,
  ICaseSkin,
} from "@/features/battles/types";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";
import { commafy } from "@/utils/commafy";
import { getPriceColor } from "@/utils/price-to-color";

import { BattleModeBadge } from "./battle-mode-badge";
import Drops from "./drops";

const SPIN_DURATION = 10000; // duration of each roll in milliseconds
const ADDITIONAL_SPIN_DURATION = 20000; // additional duration for golden spin

const Battle = ({ id }: { id: string }) => {
  const { socket } = useSocketContext();
  const { toggleModal } = useModalStore(
    useShallow((state) => ({
      toggleModal: state.toggleModal,
    })),
  );
  const { getServerTime } = useAppStore(
    useShallow((state) => ({
      getServerTime: state.getServerTime,
    })),
  );

  const [battle, setBattle] = useState<ICaseBattle | null>(null);
  const [currentRound, setCurrentRound] = useState<number>(-1);
  const [isEnded, setIsEnded] = useState<boolean>(false);

  const { getBattle } = useBattleContext();

  // Update battle data callback
  const useUpdateBattle = useCallback(
    (updatedBattle: ICaseBattle) => {
      if (updatedBattle.id === id) {
        setBattle(updatedBattle);
      }
    },
    [id],
  );

  // Transforms id's to drops
  const useFilledDrops = useMemo(() => {
    if (!battle) return null;

    const finalDrops = battle.users
      .sort((a, b) => a.seat - b.seat)
      .map((user) => {
        const userDrops = user.drops.map((dropId) => {
          for (const currentCase of battle.cases) {
            const foundItem = currentCase.skins.find(
              (item) => item.id === (dropId as unknown as number),
            );
            if (foundItem) {
              foundItem.color = getPriceColor(
                foundItem.price,
                currentCase.skins,
              );
              return foundItem;
            }
          }
          return null;
        });

        return userDrops;
      });

    return finalDrops;
  }, [battle]);

  // Returns total amount of rounds (used for gold spin)
  const useTotalRounds = useMemo(() => {
    if (!battle) return null;
    return battle.cases.reduce((acc, curr) => acc + (curr.amount || 0), 0);
  }, [battle]);

  // Calculate the timings for each round
  // This is used to determine the current round based on the elapsed time (used for gold spin) *** THIS IS CALCULATED CORRECTLY DONT TOUCH ***
  const useRoundTimings = useMemo(() => {
    if (!battle || !useFilledDrops || !useTotalRounds) return;

    let previousRoundTime = 0;
    const roundResults = Array(useTotalRounds).fill(false);
    const drops = useFilledDrops;

    for (let roundIndex = 0; roundIndex < useTotalRounds; roundIndex += 1) {
      let isAnyDropInRange = SPIN_DURATION + previousRoundTime;

      for (
        let userIndex = 0;
        userIndex < useFilledDrops.length;
        userIndex += 1
      ) {
        const userDrops = drops[userIndex];
        const drop = userDrops[roundIndex];

        if (drop && battle.isGoldenSpin) {
          // Find the original case this item belongs to
          const originalCase = battle.cases.find((battleCase) =>
            battleCase.skins.some((skin) => skin.id === drop.id),
          );

          if (originalCase && drop.price >= originalCase.price * 3) {
            isAnyDropInRange = ADDITIONAL_SPIN_DURATION + previousRoundTime;
            break;
          }
        }
      }

      previousRoundTime = isAnyDropInRange;
      roundResults[roundIndex] = isAnyDropInRange;
    }

    // Add an extra round with 5s duration if it's a tie
    if (battle.isTie) {
      roundResults.push(previousRoundTime + 8000); // New 5s round after the last round
    }

    return roundResults;
  }, [battle, useFilledDrops, useTotalRounds]);

  // Calculate Elapsed time since the battle started (THIS CALCULATES THE GLOBAL TIME ROUND ELAPSED IS FURTHER DOWN)
  const elapsedTime = useCallback(() => {
    if (!battle) return 0;

    return getServerTime() - battle.timestampCreatedAt * 1000;
  }, [battle, getServerTime]);

  // Calculate the current round based on the elapsed time
  const useCurrentRound = useCallback(() => {
    if (!useRoundTimings || !elapsedTime()) return 0;
    const round = useRoundTimings.findIndex(
      (roundTime) => elapsedTime() < roundTime,
    );
    return round;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battle, useRoundTimings, elapsedTime]);

  const useCurrentCrate = useMemo(() => {
    if (!battle || currentRound === -1) return null;
    const crateSequence = [];
    for (const crate of battle.cases) {
      if (crate.amount) {
        const coloredCrate = {
          ...crate,
          skins: crate.skins.map((skin) => ({
            ...skin,
            color: getPriceColor(skin.price, crate.skins),
          })),
        };
        for (let i = 0; i < crate.amount; i += 1) {
          crateSequence.push(coloredCrate);
        }
      }
    }
    return crateSequence[currentRound];
  }, [battle, currentRound]);

  // Calculate the number of slots based on the player mode for placement adjustment
  const slots = useMemo(() => {
    if (!battle) return 0;

    switch (battle.playerMode) {
      case EBattlePlayerMode.TWO_V_TWO:
      case EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE:
        return 4;
      case EBattlePlayerMode.ONE_V_ONE_V_ONE:
        return 3;
      case EBattlePlayerMode.ONE_V_ONE:
        return 2;
      default:
        return 2;
    }
  }, [battle]);

  const versus = useMemo(() => {
    if (!battle) return "";

    switch (battle.playerMode) {
      case EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE:
        return "1vs1vs1vs1";
      case EBattlePlayerMode.TWO_V_TWO:
        return "2vs2";
      case EBattlePlayerMode.ONE_V_ONE_V_ONE:
        return "1vs1vs1";
      case EBattlePlayerMode.ONE_V_ONE:
      default:
        return "1vs1";
    }
  }, [battle]);

  // Battle update listener
  useEffect(() => {
    socket.on("game:battles:update", useUpdateBattle);
    getBattle(id).then((battle) => {
      if (!battle) return;

      // eslint-disable-next-line react-hooks/rules-of-hooks
      useUpdateBattle(battle);
    });

    return () => {
      socket.off("game:battles:update");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, getBattle, useUpdateBattle]);

  // Update current round and isEnded based on 1000ms interval
  useEffect(() => {
    if (!useCurrentRound || !useRoundTimings || !currentRound) return;
    const interval = setInterval(() => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      if (useCurrentRound() !== currentRound) {
        // eslint-disable-next-line react-hooks/rules-of-hooks
        setCurrentRound(useCurrentRound());
      }
      if (battle?.timestampCreatedAt !== null) {
        if (
          isEnded !==
            elapsedTime() > useRoundTimings[useRoundTimings.length - 1] &&
          (battle?.users[0].drops[0] !== undefined) !== isEnded
        ) {
          setIsEnded(
            isEnded !==
              elapsedTime() > useRoundTimings[useRoundTimings.length - 1] &&
              (battle?.users[0].drops[0] !== undefined) !== isEnded,
          );
        }
      }
    }, 1000);

    return () => {
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battle]);

  const useRoundElapsedTime = useMemo(() => {
    // Handle invalid inputs
    if (!useRoundTimings || !elapsedTime()) {
      return {
        timeUntilNextRound: 0,
        currentRoundDuration: 0,
        currentRoundElapsedTime: 0,
      };
    }

    // Get current round timing and previous round timing
    const currentRoundTiming = useRoundTimings[currentRound] || 0;
    const previousRoundTiming =
      currentRound > 0 ? useRoundTimings[currentRound - 1] : 0;

    // Calculate round duration and elapsed time within current round
    const currentRoundDuration = currentRoundTiming - previousRoundTiming;
    const currentRoundElapsedTime = elapsedTime() - previousRoundTiming;

    // Calculate time until next round
    const timeUntilNextRound = Math.max(0, currentRoundTiming - elapsedTime());

    return {
      timeUntilNextRound,
      currentRoundDuration,
      currentRoundElapsedTime,
    };
  }, [useRoundTimings, elapsedTime, currentRound]);

  const amountWon = (id: string) => {
    if (!battle || !battle.winners) return;
    const amount = battle?.winners.winningTeamUsers.find(
      (userId) => userId === id,
    )
      ? battle?.winners.amountPerPlayer
      : 0;

    return amount as number;
  };
  const [showTooltip, setShowTooltip] = useState(false);

  const orderMapping = {
    "2vs2": [0, 2, 1, 3],
    "1vs1": [0, 1],
    "1vs1vs1": [0, 1, 2],
    "1vs1vs1vs1": [0, 2, 1, 3],
  };

  const usersWithSlots = Array.from({ length: slots || 0 }, (_, index) => {
    const seatOrder = orderMapping[versus as keyof typeof orderMapping];
    const targetSeat = seatOrder ? seatOrder[index] : index;
    const user = battle?.users.find((user) => user.seat === targetSeat) ?? null;
    return (
      user || {
        id: `empty-${targetSeat}`,
        seat: targetSeat,
      }
    );
  }) as IBattleUser[];

  const useIsTieBreaker = useMemo(() => {
    if (!battle) return false;
    return battle.isTie && currentRound === useTotalRounds;
  }, [battle, currentRound, useTotalRounds]);

  return (
    <div className="main-padding mb-36 flex size-full flex-col items-center">
      {/* Header */}
      <div className="header mt-8 grid w-full grid-cols-battle-header max-md:mt-1.5 max-md:grid-cols-2 max-md:gap-1.5">
        <div className="left flex items-center max-md:justify-between">
          <Link href="/battles/">
            <Button className="min-w-24" variant={"secondary"}>
              Back
            </Button>
          </Link>
          <div className="flex flex-col items-end justify-center gap-1 max-md:visible md:hidden">
            <span className="flex items-center justify-end gap-1 text-end">
              <Icons.Coin className="size-5" />
              <span className="font-semibold text-gold-main">
                {commafy(battle?.joinCost)}
              </span>
            </span>
            <span className="text-xs font-thin text-white/50">Join cost</span>
          </div>
        </div>
        <div
          className={twMerge(
            "flex items-center gap-4 max-md:hidden",
            isEnded && "opacity-25",
          )}
        >
          <div className="flex flex-col items-end justify-center gap-1">
            <span className="flex items-center justify-end gap-1 text-end">
              <Icons.Coin className="size-5" />
              <span className="font-semibold text-gold-main">
                {commafy(battle?.joinCost)}
              </span>
            </span>
            <span className="text-xs font-thin text-white/50">Join cost</span>
          </div>
          <Cases
            cases={battle?.cases as ICase[]}
            currentRound={currentRound}
            selector={false}
          />
          <Box color="gray" className="text-thin px-4 text-sm text-gold-main">
            {currentRound + 1}/{useTotalRounds}
          </Box>
        </div>
        <div className="flex items-center justify-end gap-4">
          <div className="relative">
            <Button
              variant={"secondary"}
              size={"icon"}
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                setShowTooltip(true);
                setTimeout(() => {
                  setShowTooltip(false);
                }, 2000);
              }}
            >
              <Icons.Share className="size-5" />
            </Button>
            {showTooltip && (
              <div className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-17 px-3 py-1.5 text-sm font-medium text-gold-main shadow-lg backdrop-blur-sm after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-8 after:border-transparent after:border-t-gray-17">
                Link copied
              </div>
            )}
          </div>
          <Button
            variant={"secondary"}
            size={"icon"}
            onClick={() =>
              toggleModal(EModalType.INFO_BATTLE, "open", {
                battleId: battle?.id,
                eosBlockId: battle?.eosBlockId,
                serverSeed: battle?.serverSeed,
                publicSeed: battle?.publicSeed,
                createdAt: battle?.createdAt,
              })
            }
          >
            <Icons.Info className="size-5" />
          </Button>
          <VolumeSlider
            className="!relative !w-auto"
            buttonSize="size-10"
            sliderClassName="right-0"
          />
        </div>
      </div>
      {/* Seperator */}
      <div className="mx-8 mb-3 mt-2 h-0.5 w-full bg-gray-secondary" />
      {/* Sub Header */}
      <div className="mb-8 mt-4 flex w-full items-center justify-between text-white max-md:mb-2 max-md:mt-0">
        <Box color="gray" className="px-4 text-sm">
          {(() => {
            switch (versus) {
              case "1vs1":
                return "1vs1";
              case "2vs2":
                return "2vs2";
              case "1vs1vs1":
                return "3 Way";
              case "1vs1vs1vs1":
                return "4 Way";
              default:
                return "1vs1";
            }
          })()}
        </Box>
        {useCurrentCrate ? (
          <motion.div
            key={`${(battle?.cases[0].id, currentRound)}-currentCrate`}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            className="flex items-center"
          >
            <Image
              src={useCurrentCrate.imageUrl}
              width={72}
              height={72}
              className="h-[86px] w-[152px]"
              alt="crate"
            />
            <span className="-ml-4 flex flex-col font-semibold">
              <span>{useCurrentCrate.name}</span>
              <span className="flex items-center gap-2 text-primary">
                <Icons.Coin />
                {commafy(useCurrentCrate.price)}
              </span>
            </span>
          </motion.div>
        ) : (
          <div className="battle-info">
            {isEnded ? "Finished" : "Preparing"}
          </div>
        )}

        <BattleModeBadge mode={battle?.mode ?? ""} />
      </div>
      {/* <div className="info"></div> */}
      {/* Game */}
      {battle && (
        <Game
          id={battle.id.toString()}
          users={battle.users.flat()}
          state={battle.state}
          mode={battle.mode}
          slots={slots}
          currentCrate={useCurrentCrate || ({} as ICase)}
          joinPrice={battle.joinCost}
          useRoundElapsedTime={useRoundElapsedTime}
          roundDuration={0}
          drops={useFilledDrops as ICaseSkin[][]}
          currentRound={currentRound}
          useIsEnded={isEnded as boolean}
          goldenSpin={battle.isGoldenSpin}
          tieBreaker={useIsTieBreaker}
          amountWon={amountWon}
          eosBlockId={battle ? battle.eosBlockId : null}
          versus={versus}
          tieTeamsIndexes={battle.tieTeamsIndexes}
          isTie={battle.isTie}
          winningTeam={battle.winningTeam}
        />
      )}
      {/* Drops */}
      <div
        className={twMerge(
          "mt-4 grid w-full gap-8",
          battle?.playerMode === EBattlePlayerMode.ONE_V_ONE &&
            "grid-cols-2 max-md:grid-cols-1",
          battle?.playerMode === EBattlePlayerMode.ONE_V_ONE_V_ONE &&
            "grid-cols-3 max-md:grid-cols-1",
          battle?.playerMode === EBattlePlayerMode.TWO_V_TWO &&
            "grid-cols-4 max-md:grid-cols-1",
          battle?.playerMode === EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE &&
            "grid-cols-4 max-md:grid-cols-1",
        )}
      >
        {battle &&
          usersWithSlots.map((user, index) => {
            const drops = useFilledDrops ? useFilledDrops[user.seat] || [] : [];

            return (
              <React.Fragment key={`drop-section-${user.seat}`}>
                <Drops
                  user={user as IBattleUser}
                  drops={drops as ICaseSkin[]}
                  total_rounds={useTotalRounds as number}
                  currentCrate={currentRound - 1}
                  ended={isEnded}
                  amountWon={amountWon}
                  seat={user.seat}
                  propStyling={twMerge(
                    (versus === "2vs2" || versus === "1vs1vs1vs1") &&
                      user.seat === 0 &&
                      "order-0",
                    (versus === "2vs2" || versus === "1vs1vs1vs1") &&
                      user.seat === 1 &&
                      "order-1",
                    (versus === "2vs2" || versus === "1vs1vs1vs1") &&
                      user.seat === 2 &&
                      "order-2",
                    (versus === "2vs2" || versus === "1vs1vs1vs1") &&
                      user.seat === 3 &&
                      "order-3",
                  )}
                />
              </React.Fragment>
            );
          })}
      </div>
    </div>
  );
};

export { Battle };
