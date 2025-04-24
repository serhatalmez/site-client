"use client";

import React, { useMemo } from "react";
import { twMerge } from "tailwind-merge";

import { Icons } from "@/constants/icons";
import type { EBattlePlayerMode } from "@/features/battles/constants";
import { BattleSlots, EBattleMode } from "@/features/battles/constants";
import type {
  IBattleUser,
  ICaseBattle,
  ICaseSkin,
} from "@/features/battles/types";
import { cn } from "@/lib/utils";

import { GameOverlay } from "./game-overlay";
import Spinner from "./spinner";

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

  const isEnded = battle.state === "FINISHED";

  const getSpinnerClass = (): string => {
    const baseClass = "relative flex items-center justify-center";
    const slotClasses: Record<number, string> = {
      2: "w-full",
      3: "last:w-full",
    };

    const versus = battle.playerMode as EBattlePlayerMode;

    const slotClass = slotClasses[BattleSlots[versus]];

    return cn(baseClass, slotClass, isEnded && "pointer-events-none z-10");
  };

  return (
    <div
      className={twMerge(
        `mode-${slots} relative flex w-full flex-wrap items-center justify-center p-2`,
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
        <div className="relative flex max-h-[343px] w-full items-center justify-center rounded-lg border border-light-4  bg-gradient-to-b from-dark-main via-gray-secondary-100 to-dark-main md:h-[30rem] md:flex-row">
          {usersWithSlots.map((user, i) => (
            <Spinner
              key={`spinner-${user.id}-${user.isBot ? "bot" : "user"}`}
              battle={battle}
              user={user}
              drops={drops[user.seat]}
              seat={i}
              type="BATTLE"
              isVertical={true}
              className={getSpinnerClass()}
            />
          ))}
          {battle && <GameOverlay battle={battle} />}
        </div>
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
        return "text-yellow-2";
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
          <Icons.Arrow className="absolute left-[-14px] z-50 h-auto w-12 text-dark-4" />
          <Icons.Arrow className="absolute right-[-14px] z-50 h-auto w-12 rotate-180 text-dark-4" />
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

      <div className="size-full rounded-2xl bg-dark-4"></div>
    </div>
  );
};
