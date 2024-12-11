"use client";

import { useAnimate, useMotionValue } from "framer-motion";
import React, { useEffect, useMemo } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { IBattleUser, ICaseBattle, ICaseSkin } from "@/features/battles/types";
import { useCurrentRoundItems } from "../../hooks/useCurrentRoundItems";
import { TieBreaker } from "./tie-breaker";
import { GameSeparator } from "./game-seperator";
import { BattleSlots, EBattlePlayerMode } from "@/features/battles/constants";
import { AnimatedGameOverlay } from "./game-overlay";

type GameProps = {
  users: IBattleUser[];
  battle: ICaseBattle;
  currentCrate: ICaseSkin;
  drops: ICaseSkin[][];
  currentRound: number;
  amountWon: number;
  tieBreaker: boolean;
  tieTeamsIndexes: number[];
  winningTeam: number;
};

export const Game: React.FC<GameProps> = ({
  users,
  battle,
  currentCrate,
  drops,
  currentRound,
  amountWon,
  tieBreaker,
  tieTeamsIndexes,
  winningTeam,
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
          seat: targetSeat,
        }
      );
    }) as IBattleUser[];
  }, [battle, slots]);

  const { tieBreakerUsers, handleTieBreakerAnimation } = useTieBreaker({
    tieBreaker,
    users,
    currentCrate,
    currentRound,
    id,
    tieTeamsIndexes,
    winningTeam,
    scope,
    tieBreakerX,
    animate,
  });

  const { countdown } = useCountdown({
    useRoundElapsedTime,
    currentRound,
    useIsEnded,
  });

  // Run tiebreaker animation
  useEffect(() => {
    if (tieBreaker) {
      handleTieBreakerAnimation();
    }
  }, [tieBreaker, handleTieBreakerAnimation]);

  return (
    <div
      className={twMerge(
        `mode-${slots} relative flex w-full flex-wrap items-center justify-center rounded-md`,
      )}
    >
      {isEnded && (
        <div className="absolute left-0 top-0 z-50 flex h-4/5 w-full cursor-pointer items-center justify-center rounded-lg border-none p-[6px_12px] transition-all duration-300 ease-linear">
          <Button shadows="gold" className="px-4" onClick={() => {}}>
            Create Same Battle
          </Button>
        </div>
      )}

      {tieBreaker && (
        <TieBreaker scope={scope} tieBreakerX={0} users={tieBreakerUsers} />
      )}

      <div
        className={twMerge(
          "flex w-full flex-wrap items-center justify-center overflow-hidden rounded-md",
        )}
      >
        <SpinnerGrid
          battle={battle}
          users={usersWithSlots}
          currentCrate={currentCrate}
          currentRound={currentRound}
          amountWon={amountWon}
        />
      </div>

      <GameSeparator slots={slots} mode={"SOLO"} />

      <AnimatedGameOverlay
        eosBlockId={battle.eosBlockId}
        currentRound={currentRound}
        isEnded={isEnded}
        countdown={countdown}
      />
    </div>
  );
};
