"use client";

import { useAnimate, useMotionValue } from "framer-motion";
import React, { useMemo } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { BattleSlots, EBattlePlayerMode } from "@/features/battles/constants";
import type {
  IBattleUser,
  ICase,
  ICaseBattle,
  ICaseSkin,
} from "@/features/battles/types";

import { useCurrentRoundItems } from "../../hooks/useCurrentRoundItems";
import { AnimatedGameOverlay, GameOverlay } from "./game-overlay";
import { SpinnerSeparator } from "./game-seperator";
import { SpinnerGrid } from "./spinner-grid";

type GameProps = {
  users: IBattleUser[];
  battle: ICaseBattle;
  currentCase: ICase | null;
  drops: ICaseSkin[][];
  currentRound: number;
  amountWon: number;
  tieBreaker: boolean;
  tieTeamsIndexes: number[];
  winningTeam: number;
  timeElapsed: number;
};

export const Game: React.FC<GameProps> = ({
  users,
  battle,
  currentCase,
  drops,
  currentRound,
  amountWon,
  tieBreaker,
  tieTeamsIndexes,
  winningTeam,
  timeElapsed,
}) => {
  const { me, playSound } = useAppStore(
    useShallow((state) => ({ me: state.me, playSound: state.playSound })),
  );

  const isEnded = useMemo(() => battle.state === "ended", [battle.state]);

  const slots = useMemo(
    () => BattleSlots[battle.playerMode],
    [battle.playerMode],
  );

  // Animation setup
  const tieBreakerX = useMotionValue(0);
  const [scope, animate] = useAnimate();

  // Custom hooks
  const { userItems } = useCurrentRoundItems(drops, currentRound, users);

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
          <Button className="px-4" onClick={() => {}}>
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
        />
      </div>

      <SpinnerSeparator slots={slots} mode={battle.mode} />

      <GameOverlay
        eosBlockId={battle.eosBlockId}
        currentRound={currentRound}
        isEnded={isEnded}
        useRoundElapsedTime={{
          timeUntilNextRound: 0,
          currentRoundDuration: 0,
          currentRoundElapsedTime: timeElapsed,
        }}
        countdown={10}
      />

      <AnimatedGameOverlay
        eosBlockId={battle.eosBlockId}
        currentRound={currentRound}
        isEnded={isEnded}
        useRoundElapsedTime={{
          timeUntilNextRound: 0,
          currentRoundDuration: 0,
          currentRoundElapsedTime: timeElapsed,
        }}
        countdown={10}
      />
    </div>
  );
};
