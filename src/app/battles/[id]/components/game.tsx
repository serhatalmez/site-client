"use client";

import React, { useMemo } from "react";
import { twMerge } from "tailwind-merge";

import { BattleSlots } from "@/features/battles/constants";
import type {
  IBattleUser,
  ICaseBattle,
  ICaseSkin,
} from "@/features/battles/types";

import { GameOverlay } from "./game-overlay";
import { SpinnerGrid } from "./spinner-grid";

type GameProps = {
  battle: ICaseBattle;
  drops: ICaseSkin[][];
};

export const Game: React.FC<GameProps> = ({ battle, drops }) => {
  const slots = useMemo(
    () => BattleSlots[battle.playerMode],
    [battle.playerMode],
  );

  const usersWithSlots = useMemo(() => {
    if (!battle) return [];

    return Array.from({ length: slots || 0 }, (_, index) => {
      return (
        battle?.users.find((user) => user.seat === index) || {
          id: `empty-${index}`,
          empty: true,
          seat: index,
        }
      );
    }) as IBattleUser[];
  }, [battle, slots]);

  return (
    <div
      className={twMerge(
        `mode-${slots} relative flex w-full flex-wrap items-center justify-center rounded bg-dark-secondary`,
      )}
    >
      {/* {tieBreaker && (
        <TieBreaker scope={scope} tieBreakerX={0} users={tieBreakerUsers} />
      )} */}

      <div
        className={
          "flex w-full flex-wrap items-center justify-center overflow-hidden rounded-md"
        }
      >
        <SpinnerGrid battle={battle} users={usersWithSlots} drops={drops} />
      </div>

      <GameOverlay battle={battle} />
    </div>
  );
};
