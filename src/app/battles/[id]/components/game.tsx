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
      <BorderGradient mode={battle.mode} />

      <div
        className={
          "relative flex w-full flex-wrap items-center justify-center rounded-lg"
        }
      >
        {/* {battle.state !== "FINISHED" && battle.state !== "PREPARING" && (
          <div className="absolute flex w-[105%] justify-between overflow-visible">
            <div
              className="bg-white rounded-md size-4 drop-shadow-lg"
              style={{
                clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                transform: "rotate(90deg)",
              }}
            ></div>
            <div
              className="bg-white rounded-md size-4 drop-shadow-lg"
              style={{
                clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                transform: "rotate(270deg)",
              }}
            ></div>
          </div>
        )} */}
        <SpinnerGrid battle={battle} users={usersWithSlots} drops={drops} />
      </div>
    </div>
  );
};

const BorderGradient: React.FC<{ mode: string }> = ({ mode }) => {
  const gradientBorderColor = useMemo(() => {
    switch (mode) {
      case EBattleMode.GROUP:
        return "bg-battle-border-green";
      default:
        return "bg-battle-border-yellow";
    }
  }, [mode]);

  const selectorColor = useMemo(() => {
    switch (mode) {
      case EBattleMode.GROUP:
        return "text-green-2";
      case EBattleMode.TERMINAL:
        return "text-red-1";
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
      <Icons.Arrow className="absolute left-[-25px] z-50 h-auto w-16 text-gray-main" />
      <Icons.Arrow className="absolute right-[-25px] z-50 h-auto w-16 rotate-180 text-gray-main" />
      <Icons.Arrow
        className={cn(
          "absolute left-[-15px] z-50 h-auto w-10 text-green-2",
          selectorColor,
        )}
      />
      <Icons.Arrow
        className={cn(
          "absolute right-[-15px] z-50 h-auto w-10 rotate-180 text-green-2",
          selectorColor,
        )}
      />

      <div className="size-full rounded-2xl bg-gray-main"></div>
    </div>
  );
};
