/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import "@/app/battles/components/mask-image.css";

// import "@/app/battles/components/Game/Game.scss";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";

import Spinner from "@/app/battles/components/Spinner/Spinner";
import { Button } from "@/components/ui/button";
import { useAppContext } from "@/contexts/AppContext";
import { useBattleContext } from "@/contexts/BattleContext";
import type {
  EBattleMode,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import type {
  IBattleUser,
  ICase,
  ICaseSkin,
  ICreateBattleCase,
} from "@/features/battles/types";

const Game = ({
  id,
  users,
  state,
  mode,
  slots,
  currentCrate,
  joinPrice,
  useIsEnded,
  drops,
  roundDuration,
  currentRound,
  useRoundElapsedTime,
  goldenSpin,
  eosBlockId,
  amountWon,
  versus,
}: IGameProps) => {
  const { me } = useAppContext();
  const {
    getCases,
    setSelectedCases,
    getBattle,
    setIsPrivate,
    setSelectedMode,
    setSelectedVersus,
  } = useBattleContext();
  const router = useRouter();

  const [countdown, setCountdown] = useState(
    useRoundElapsedTime.timeUntilNextRound / 1000,
  );

  const userItems = useMemo(() => {
    if (currentRound >= 0) {
      const currentRoundDrops: ICaseSkin[] = [];
      users.forEach((user, index) => {
        currentRoundDrops.push(drops[user.seat][currentRound]);
      });

      return currentRoundDrops;
    }

    return [];
  }, [drops, currentRound, users]);

  const orderMapping = {
    "2vs2": [0, 2, 1, 3],
    "1vs1": [0, 1],
    "1vs1vs1": [0, 1, 2],
    "1vs1vs1vs1": [0, 2, 1, 3],
  };

  const usersWithSlots = Array.from({ length: slots || 0 }, (_, index) => {
    const seatOrder = orderMapping[versus as keyof typeof orderMapping];
    const targetSeat = seatOrder ? seatOrder[index] : index;
    const user = users.find((user) => user.seat === targetSeat) ?? null;
    return (
      user || {
        id: `empty-${targetSeat}`,
        seat: targetSeat,
      }
    );
  }) as IBattleUser[];

  const handleCreateSame = async () => {
    const currentGame = await getBattle(id);
    const casesToAdd = [] as ICreateBattleCase[];
    (currentGame?.cases as ICreateBattleCase[]).forEach(
      (c: ICreateBattleCase) => {
        casesToAdd.push({
          id: c.id,
          amount: c.amount ?? 1, // Provide a default value for amount
        });
      },
    );

    const cases = await getCases();
    casesToAdd.forEach((item) => {
      const caseIndex = cases.findIndex((c) => c.id === item.id);
      if (caseIndex !== -1) {
        cases[caseIndex].amount = item.amount;
      }
    });

    setIsPrivate(currentGame?.isPrivate as boolean);
    setSelectedMode(currentGame?.mode as EBattleMode);
    setSelectedVersus(currentGame?.playerMode as EBattlePlayerMode);
    setSelectedCases(cases);

    router.push("/battles/create");
  };

  useEffect(() => {
    // Reset countdown when timeUntilNextRound changes
    setCountdown(useRoundElapsedTime.timeUntilNextRound / 1000);

    // Only start countdown if we're within the 8.5 second window
    if (
      currentRound >= 0 &&
      useRoundElapsedTime.timeUntilNextRound <=
        useRoundElapsedTime.currentRoundDuration - 1000 &&
      !useIsEnded
    ) {
      const timer = setInterval(() => {
        setCountdown((prevCount) => {
          if (prevCount <= 0) {
            clearInterval(timer);
            return 0;
          }
          return Math.max(0, prevCount - 0.1); // Update every 100ms for smoother countdown
        });
      }, 100);

      return () => clearInterval(timer);
    }
  }, [
    useRoundElapsedTime.timeUntilNextRound,
    useIsEnded,
    currentRound,
    useRoundElapsedTime.currentRoundDuration,
  ]);

  // const useTieBreakerUsers = useMemo(() => {
  //  const amountTiles = 50;

  // }, [users, state, versus]);

  // const useTieBreakerUsers = useMemo(() => {
  //   const amountTiles = 50;
  //   const randomUsers = [];
  //   for (let i = 0; i < amountTiles; i++) {
  //     const randomIndex = Math.floor(Math.random() * users.length);
  //     randomUsers.push(users[randomIndex]);
  //   }
  //   return randomUsers;
  // }, [users]);

  return (
    <div
      className={twMerge(
        `mode-${slots} relative flex w-full flex-wrap items-center justify-center rounded-md`,
      )}
    >
      {useIsEnded && (
        <div className="absolute left-0 top-0 z-50 flex h-4/5 w-full cursor-pointer items-center justify-center rounded-lg border-none p-[6px_12px] transition-all duration-300 ease-linear">
          <Button
            shadows="gold"
            className="px-4"
            onClick={() => {
              handleCreateSame();
            }}
          >
            Create Same Battle
            {/* <Image
              src={"/assets/img/app/coin.svg"}
              width={16}
              height={16}
              alt="coins"
            />
            {joinPrice} */}
          </Button>
        </div>
      )}
      {/* {useIsEnded && (
        <div className="relative flex items-center justify-center w-full h-12 mb-4 overflow-hidden mask-me rounded-r-md bg-gray-light/40">
          <Icons.SpinnerSelector className="absolute top-0 z-20 size-12 opacity-85" />
          <div className="absolute left-1/2 flex -translate-x-[800px] items-center gap-2">
            {useTieBreakerUsers.map((user, index) => (
              <div
                key={`tie-breaker-tile-${index}`}
                className="flex items-center justify-center"
                id={`tie-breaker-tile-${index}`}
              >
                <div className="flex items-center justify-center rounded-full size-8 bg-gray-light/40">
                  <Image
                    src={
                      user.avatar
                        ? user.avatar
                        : `/assets/v2/battle/bot-${user.seat}.webp`
                    }
                    alt="Avatar"
                    className="rounded-full"
                    width={28}
                    height={28}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )} */}
      <div
        className={twMerge(
          "flex w-full flex-wrap items-center justify-center overflow-hidden rounded-md",
        )}
      >
        {usersWithSlots.map((user, index) => {
          return (
            <React.Fragment
              key={`spinner-${user.id}-${user.isBot ? "bot" : "user"}`}
            >
              <Spinner
                battleId={id}
                user={user}
                state={state}
                isSelf={users[0]?.id === me?.id}
                seat={user.seat}
                currentCrate={currentCrate}
                currentRound={currentRound}
                joinPrice={joinPrice}
                useIsEnded={useIsEnded}
                useRoundElapsedTime={useRoundElapsedTime}
                roundDuration={roundDuration}
                winning_item={userItems[user.seat]}
                goldenSpin={goldenSpin}
                drops={drops[user.seat]}
                amountWon={amountWon}
                type="game"
                slots={slots}
                versus={versus}
                propStyling={twMerge(
                  slots === 3 && "last:w-full",
                  slots === 2 && "w-full",
                  (versus === "2vs2" || versus === "1vs1vs1vs1") &&
                    user.seat === 0 &&
                    "order-0 max-md:order-0",
                  (versus === "2vs2" || versus === "1vs1vs1vs1") &&
                    user.seat === 1 &&
                    "order-2 max-md:order-1",
                  (versus === "2vs2" || versus === "1vs1vs1vs1") &&
                    user.seat === 2 &&
                    "order-1 max-md:order-2",
                  (versus === "2vs2" || versus === "1vs1vs1vs1") &&
                    user.seat === 3 &&
                    "order-3 max-md:order-3",
                )}
              />
            </React.Fragment>
          );
        })}
      </div>

      <Image
        src={`/assets/img/games/battles/spinner-seperator-${slots}${
          mode !== "NORMAL" ? `-${mode.toLowerCase()}` : ""
        }.png`}
        alt="Seperator"
        className="absolute z-10 w-[327px] max-md:hidden"
        width={327}
        height={327}
      />
      {eosBlockId !== null && currentRound === -1 && !useIsEnded && (
        <div className="absolute z-10 flex size-full items-center justify-center rounded-md bg-dark-secondary/60 backdrop-blur-sm">
          <div className="flex h-[80px] w-[172px] flex-col items-center justify-center rounded-md border border-gray-b bg-dark-secondary text-sm text-white/40">
            <span>Awaiting EOS block:</span>
            <span>{eosBlockId}</span>
          </div>
        </div>
      )}
      {useRoundElapsedTime.timeUntilNextRound <=
        useRoundElapsedTime.currentRoundDuration - 1000 &&
        !useIsEnded &&
        currentRound > 0 && (
          <div className="absolute z-10 flex size-full items-center justify-center rounded-md bg-dark-secondary/60 backdrop-blur-sm">
            <div className="flex h-[80px] w-[172px] flex-col items-center justify-center rounded-md border border-gray-b bg-dark-secondary text-sm text-white/40">
              <span>Next round in:</span>
              <span className="tabular-nums">{countdown.toFixed(2)}s</span>
            </div>
          </div>
        )}
    </div>
  );
};

interface IGameProps {
  id: string;
  users: IBattleUser[];
  state: string;
  mode: string;
  slots: number;
  currentCrate: ICase;
  joinPrice: number;
  useIsEnded: boolean;
  drops: ICaseSkin[][];
  useRoundElapsedTime: TRoundElapsedTime;
  roundDuration: number;
  currentRound: any;
  goldenSpin: boolean;
  eosBlockId: number | null;
  amountWon: (id: string) => number | undefined;
  versus: string;
}

type TRoundElapsedTime = {
  timeUntilNextRound: number;
  currentRoundDuration: number;
  currentRoundElapsedTime: number;
};

export { Game };
