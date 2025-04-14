"use client";

import React, { useMemo } from "react";
import { twMerge } from "tailwind-merge";

import { Icons } from "@/constants/icons";
import { BattleSlots, EBattleMode } from "@/features/battles/constants";
import type {
  IBattleUser,
  ICaseBattle,
  ICaseSkin,
} from "@/features/battles/types";
import { cn } from "@/lib/utils";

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
        `mode-${slots} relative flex w-full flex-wrap items-center justify-center rounded-2xl p-2`,
      )}
    >
      {/* {tieBreaker && (
        <TieBreaker scope={scope} tieBreakerX={0} users={tieBreakerUsers} />
      )} */}
      <BorderGradient mode={battle.mode} isTie={battle.isTie} />

      <div
        className={
          "relative flex w-full flex-wrap items-center justify-center rounded-lg"
        }
      >
        <SpinnerGrid battle={battle} users={usersWithSlots} drops={drops} />
      </div>
    </div>
  );
};

const BorderGradient: React.FC<{ mode: string; isTie: boolean }> = ({
  mode,
  isTie,
}) => {
  const gradientBorderColor = useMemo(() => {
    switch (mode) {
      case EBattleMode.GROUP:
        return "bg-battle-border-green";
      case EBattleMode.TERMINAL:
        return "bg-battle-border-red";

      default:
        return "bg-battle-border-yellow";
    }
  }, [mode]);

  const selectorColor = useMemo(() => {
    switch (mode) {
      case EBattleMode.GROUP:
        return "text-green-2";
      case EBattleMode.TERMINAL:
        return "text-red-1 ";
      default:
        return "text-yellow-3";
    }
  }, [mode]);

  return (
    <div
      className={cn(
        "absolute flex size-full items-center rounded-2xl p-[2px]",
        gradientBorderColor,
      )}
    >
      {!isTie && (
        <>
          <Icons.Arrow className="absolute -left-[14px] z-50 h-auto w-12 text-gray-main" />
          <Icons.Arrow className="absolute -right-[14px] z-50 h-auto w-12 rotate-180 text-gray-main" />
          <Icons.Arrow
            className={cn(
              "absolute -left-[13px] z-50 h-auto w-9 text-green-2",
              selectorColor,
            )}
          />
          <Icons.Arrow
            className={cn(
              "absolute -right-[13px] z-50 h-auto w-9 rotate-180 text-green-2",
              selectorColor,
            )}
          />
        </>
      )}

      <div className="size-full rounded-2xl bg-gray-main"></div>
    </div>
  );
};
