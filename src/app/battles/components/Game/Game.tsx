/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

// import "@/app/battles/components/Game/Game.scss";

import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useMemo } from "react";
import { twMerge } from "tailwind-merge";

import Spinner from "@/app/battles/components/Spinner/Spinner";
import { Button } from "@/components/Button";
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
  useRoundElapseTime,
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

  const userItems = useMemo(() => {
    const currentRoundDrops: ICaseSkin[] = [];
    users.forEach((user, index) => {
      currentRoundDrops.push(drops[index][currentRound]);
    });

    return currentRoundDrops;
  }, [drops, currentRound, users]);

  const usersWithSlots = Array.from(
    { length: slots },
    (_, index) => users[index] || { id: `empty-${index}` },
  ) as IBattleUser[];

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

  return (
    <div
      className={twMerge(
        `mode-${slots} relative flex w-full flex-wrap items-center justify-center rounded-md`,
      )}
    >
      {state === "FINISHED" && (
        <div className="absolute left-0 top-0 z-50 flex h-4/5 w-full cursor-pointer items-center justify-center rounded-lg border-none p-[6px_12px] transition-all duration-300 ease-linear">
          <Button
            type="primary"
            onClick={() => {
              handleCreateSame();
            }}
          >
            CREATE SAME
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
      <div
        className={twMerge("flex w-full flex-wrap items-center justify-center")}
      >
        {(versus() === "2vs2"
          ? [0, 2, 1, 3]
          : usersWithSlots.map((_, i) => i)
        ).map((reorderedIndex) => {
          const user = usersWithSlots[reorderedIndex];
          return (
            <React.Fragment
              key={`spinner-${user.id}-${user.isBot ? "bot" : "user"}`}
            >
              <Spinner
                battleId={id}
                user={user}
                state={state}
                isSelf={users[0]?.id === me?.id}
                seat={reorderedIndex}
                currentCrate={currentCrate}
                currentRound={currentRound}
                joinPrice={joinPrice}
                useIsEnded={useIsEnded}
                useRoundElapseTime={useRoundElapseTime}
                roundDuration={roundDuration}
                winning_item={userItems[reorderedIndex]}
                goldenSpin={goldenSpin}
                drops={drops[reorderedIndex]}
                amountWon={amountWon}
                type="game"
                slots={slots}
                propStyling={twMerge(
                  slots === 3 && "last:w-full",
                  slots === 2 && "w-full",
                )}
                versus={versus}
              />
            </React.Fragment>
          );
        })}
      </div>

      <Image
        src={`https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/games/battles/spinner-seperator-${
          versus() === "2vs2" ? 5 : slots
        }${mode !== "NORMAL" ? `-${mode.toLowerCase()}` : ""}.png`}
        alt="Seperator"
        className="absolute z-10 w-[327px]"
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
  useRoundElapseTime: number;
  roundDuration: number;
  currentRound: any;
  goldenSpin: boolean;
  eosBlockId: number | null;
  amountWon: (id: string) => number | undefined;
  versus: () => string;
}

export { Game };
