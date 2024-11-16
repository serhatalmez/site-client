"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";

import { Cases } from "@/app/battles/components/Cases";
import { Game } from "@/app/battles/components/Game";
import { Box } from "@/components/Box";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useAppContext } from "@/contexts/AppContext";
import { useBattleContext } from "@/contexts/BattleContext";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useSocketContext } from "@/contexts/SocketContext";
import { EBattlePlayerMode } from "@/features/battles/constants";
import type { IBattleUser, ICase, ICaseBattle, ICaseSkin } from "@/features/battles/types";
import { commafy } from "@/utils/commafy";

import { BattleModeBadge } from "../battle-mode-badge";
import Drops from "../Drops/Drops";
import { getPriceColor } from "@/utils/priceToColor";

const SPIN_DURATION = 10000; // duration of each roll in milliseconds
const ADDITIONAL_SPIN_DURATION = 20000; // additional duration for golden spin
const MULTIPLIER = 3; // DROP ITEM PRICE > CASE PRICE * MULTIPLIER

const Battle = ({ id }: { id: string }) => {
  const { socket } = useSocketContext();
  const { getServerTime } = useAppContext();
  const { toggleModal } = useModalContext();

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

    const finalDrops = battle.users.map((user) => {
      const userDrops = user.drops.map((dropId) => {
        for (const currentCase of battle.cases) {
          // @ts-ignore
          const foundItem = currentCase.skins.find(
            // @ts-ignore
            (item) => item.id === (dropId as unknown as number),
          );
          if (foundItem) {
            foundItem.color = getPriceColor(foundItem.price, currentCase.skins);
            return foundItem;
          }
        }
        return null;
      });
      return userDrops;
      // return [];
    });

    return finalDrops;
  }, [battle]);

  // Returns total amount of rounds (used for gold spin)
  const useTotalRounds = useMemo(() => {
    if (!battle) return null;
    return battle.cases.reduce((acc, curr) => acc + (curr.amount || 0), 0);
  }, [battle]);

  // Calculate the timings for each round
  // This is used to determine the current round based on the elapsed time (used for gold spin)
  const useRoundTimings = useMemo(() => {
    if (!battle || !useFilledDrops || !useTotalRounds) return;

    let previousRoundTime = 0;

    const roundResults = Array(useTotalRounds).fill(false); // Initialize an array for each round, default to false
    const drops = useFilledDrops; // Get the filled drops

    // Loop through each round index
    for (let roundIndex = 0; roundIndex < useTotalRounds; roundIndex += 1) {
      let isAnyDropInRange = SPIN_DURATION + previousRoundTime; // Flag for whether any drop in this round is valid

      // Loop through each user's drops
      for (
        let userIndex = 0;
        userIndex < useFilledDrops.length;
        userIndex += 1
      ) {
        const userDrops = drops[userIndex]; // Get the user's drops
        const drop = userDrops[roundIndex]; // Get the drop for this user in the current round
        if (drop && drop.ticketEnd - drop.ticketStart <= 10000 && battle.goldenSpin) {
          // If the drop exists and has a ticket range <= 10,000, set the flag to true
          isAnyDropInRange = ADDITIONAL_SPIN_DURATION + previousRoundTime; // Set the flag to true
          break; // No need to check more users for this round if we already found a valid drop
        }
      }
      // Set the round result to true if any drop in this round is valid
      previousRoundTime = isAnyDropInRange;
      roundResults[roundIndex] = isAnyDropInRange;
    }

    return roundResults;
  }, [battle, useFilledDrops, useTotalRounds]);

  // Calculate Elapsed time since the battle started (THIS CALCULATES THE GLOBAL TIME ROUND ELAPSED IS FURTHER DOWN)
  const elapsedTime = useCallback(() => {
    if (!battle) return 0;

    return getServerTime() - battle.timestampCreatedAt * 1000;
  }, [battle]);

  // Calculate the current round based on the elapsed time
  const useCurrentRound = useCallback(() => {
    if (!useRoundTimings || !elapsedTime()) return 0;
    const round = useRoundTimings.findIndex(
      (roundTime) => elapsedTime() < roundTime,
    );
    return round;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battle, useRoundTimings, elapsedTime]);

  // Calculate Elapsed time for current round
  const useRoundElapseTime = useMemo(() => {
    if (!battle || !useRoundTimings) return;
    return useRoundTimings[currentRound] - elapsedTime();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battle, currentRound]);

  // Returns round duration for current round (important for gold spin)
  const useRoundDuration = useMemo(() => {
    if (!battle || !useRoundTimings) return;
    return (
      useRoundTimings[currentRound] -
      (useRoundTimings[currentRound - 1] < 0
        ? 0
        : useRoundTimings[currentRound - 1])
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battle, currentRound]);

  // check the timings
  useEffect(() => {
    console.log("useRoundTimings", useRoundTimings);
    console.log("useFilledDrops", useFilledDrops);
    console.log("useRoundElapseTime", useRoundElapseTime);
  }, [useRoundTimings, useRoundElapseTime, useCurrentRound]);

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
      if (useCurrentRound() !== currentRound) {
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

  const amountWon = (id: string) => {
    if (!battle || !battle.winners) return;
    const amount = battle?.winners.winningTeamUsers.find(
      (userId) => userId === id,
    )
      ? battle?.winners.amountPerPlayer
      : 0;

    return amount as number;
  };

  return (
    <div className="flex flex-col items-center w-full px-4 md:px-8 xl:px-24">
      {/* Header */}
      <div className="grid w-full mt-8 header grid-cols-battle-header">
        <div className="flex items-center left">
          <Link href="/battles/">
            <Button className="min-w-24" variant={"secondary"}>
              Back
            </Button>
          </Link>
        </div>
        <div
          className={twMerge(
            "flex items-center gap-4",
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
          <Box color="gray" className="px-4 text-sm text-thin text-gold-main">
            {currentRound + 1}/{useTotalRounds}
          </Box>
        </div>
        <div className="flex items-center justify-end gap-4">
          {/* <span>BATTLE - {battle?.id}</span> */}
          <Button
            variant={"secondary"}
            onClick={() =>
              toggleModal(EModalType.SHARE_BATTLE, "open", {
                battleId: battle?.id,
              })
            }
          >
            <Icons.Share className="size-5" />
            Share
          </Button>
          <Button
            variant={"secondary"}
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
            Info
          </Button>
        </div>
      </div>
      {/* Seperator */}
      <div className="mx-8 mb-3 mt-2 h-0.5 w-full bg-gray-secondary" />
      {/* Sub Header */}
      <div className="flex items-center justify-between w-full mt-4 mb-8 text-white">
        <Box color="gray" className="px-4 text-sm">
          {versus}
        </Box>
        {useCurrentCrate ? (
          <motion.div
            key={`${battle?.cases[0].id}-currentCrate`}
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
            <span className="flex flex-col -ml-4">
              <span>{useCurrentCrate.name}</span>
              <span className="gradient-primary">
                <Image
                  src="/assets/img/app/coin.svg"
                  width={16}
                  height={16}
                  alt="coins"
                />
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
          useRoundElapseTime={useRoundElapseTime as number}
          roundDuration={useRoundDuration as number}
          drops={useFilledDrops as ICaseSkin[][]}
          currentRound={currentRound}
          useIsEnded={isEnded as boolean}
          goldenSpin={battle.goldenSpin}
          amountWon={amountWon}
          eosBlockId={battle ? battle.eosBlockId : null}
          versus={versus}
        />
      )}
      {/* Drops */}
      <div
        className={twMerge(
          "mt-4 grid w-full gap-8",
          battle?.playerMode === EBattlePlayerMode.ONE_V_ONE && "grid-cols-2",
          battle?.playerMode === EBattlePlayerMode.ONE_V_ONE_V_ONE &&
        "grid-cols-3",
          battle?.playerMode === EBattlePlayerMode.TWO_V_TWO && "grid-cols-2",
          battle?.playerMode === EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE &&
        "grid-cols-4",
        )}
      >
        {battle &&
          Array.from({ length: slots }, (_, index) => {
            const user = battle.users.find((user) => user.seat === index) || {
              id: `empty-${index}`,
              seat: index,
              drops: [],
            };

            const drops = useFilledDrops
              ? useFilledDrops[battle.users.indexOf(user as IBattleUser)] || []
              : [];
              
            return (
              <React.Fragment key={`drop-section-${index}`}>
                <Drops
                  user={user as IBattleUser}
                  drops={drops as ICaseSkin[]}
                  total_rounds={useTotalRounds as number}
                  currentCrate={currentRound - 1}
                  ended={isEnded}
                  amountWon={amountWon}
                  seat={user.seat}
                  propStyling={twMerge(
                    versus === "2vs2" && "order-0",
                    versus === "2vs2" && index === 0 && "order-0",
                    versus === "2vs2" && index === 2 && "order-1",
                    versus === "2vs2" && index === 1 && "order-2",
                    versus === "2vs2" && index === 3 && "order-3",
                  )}
                />
              </React.Fragment>
            );
          })
        }
      </div>
    </div>
  );
};

export { Battle };
