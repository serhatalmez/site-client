"use client";

import React, { useMemo } from "react";
import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import { BattleSlots, EBattlePlayerMode } from "@/features/battles/constants";
import type {
  IBattleUser,
  ICaseBattle,
  ICaseSkin,
} from "@/features/battles/types";

import { GameOverlay } from "./game-overlay";
import { SpinnerSeparator } from "./game-seperator";
import { SpinnerGrid } from "./spinner-grid";

type GameProps = {
  battle: ICaseBattle;
  drops: ICaseSkin[][];
  currentRound: number;
  isEnded: boolean;
  createSameBattle: () => void;
};

export const Game: React.FC<GameProps> = ({
  battle,
  drops,
  currentRound,
  isEnded,
  createSameBattle,
}) => {
  const slots = useMemo(
    () => BattleSlots[battle.playerMode],
    [battle.playerMode],
  );

  // Animation setup
  // const tieBreakerX = useMotionValue(0);
  // const [scope, animate] = useAnimate();

  // // Custom hooks
  // const { userItems } = useCurrentRoundItems(drops, currentRound, users);

  const usersWithSlots = useMemo(() => {
    if (!battle) return [];

    const order = {
      [EBattlePlayerMode.ONE_V_ONE]: [0, 1],
      [EBattlePlayerMode.ONE_V_ONE_V_ONE]: [0, 1, 2],
      [EBattlePlayerMode.TWO_V_TWO]: [0, 2, 1, 3],
      [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: [0, 2, 1, 3],
    };

    return Array.from({ length: slots || 0 }, (_, index) => {
      const seatOrder = order[battle?.playerMode];

      const targetSeat = seatOrder ? seatOrder[index] : index;

      return (
        battle?.users.find((user) => user.seat === targetSeat) || {
          id: `empty-${targetSeat}`,
          empty: true,
          seat: targetSeat,
        }
      );
    }) as IBattleUser[];
  }, [battle, slots]);

  return (
    <div
      className={twMerge(
        `mode-${slots} relative flex w-full flex-wrap items-center justify-center rounded-md`,
      )}
    >
      {isEnded && (
        <div className="absolute left-0 top-0 z-50 flex h-4/5 w-full cursor-pointer items-center justify-center rounded-lg border-none p-[6px_12px] transition-all duration-300 ease-linear">
          <Button className="px-4" onClick={createSameBattle}>
            Create Same Battle
          </Button>
        </div>
      )}

      {/* {tieBreaker && (
        <TieBreaker scope={scope} tieBreakerX={0} users={tieBreakerUsers} />
      )} */}

      <div
        className={
          "flex w-full flex-wrap items-center justify-center overflow-hidden rounded-md"
        }
      >
        <SpinnerGrid
          battle={battle}
          users={usersWithSlots}
          currentRound={currentRound}
          drops={drops}
          isEnded={isEnded}
        />
      </div>

      <GameOverlay
        eosBlockId={battle.eosBlockId}
        currentRound={currentRound}
        isEnded={isEnded}
      />

      <SpinnerSeparator slots={slots} mode={battle.mode} />
    </div>
  );
};
