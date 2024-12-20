import React from "react";
import { twMerge } from "tailwind-merge";

import Spinner from "@/app/battles/[id]/components/spinner";
import { BattleSlots, EBattlePlayerMode } from "@/features/battles/constants";
import type {
  IBattleUser,
  ICaseBattle,
  ICaseSkin,
} from "@/features/battles/types";

interface SpinnerGridProps {
  battle: ICaseBattle;
  users: IBattleUser[];
  currentRound: number;
  drops: ICaseSkin[][];
  isEnded: boolean;
}

export const SpinnerGrid: React.FC<SpinnerGridProps> = ({
  battle,
  users,
  drops,
  isEnded,
  currentRound,
}) => {
  // Get spinner class based on user seat and battle mode
  const getSpinnerClass = (seat: number): string => {
    const baseClass = "relative flex items-center justify-center";
    const slotClasses: Record<number, string> = {
      2: "w-full",
      3: "last:w-full",
    };

    const versus = battle.playerMode as EBattlePlayerMode;

    const slotClass = slotClasses[BattleSlots[versus]];

    const seatClasses: Record<number, string> = {
      0: "order-0 max-md:order-0",
      1: "order-2 max-md:order-1",
      2: "order-1 max-md:order-2",
      3: "order-3 max-md:order-3",
    };

    const seatClass = seatClasses[seat];

    return twMerge(
      baseClass,
      slotClass,
      ...(versus === EBattlePlayerMode.TWO_V_TWO ||
      versus === EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE
        ? [seatClass]
        : []),
    );
  };

  return (
    <div className="flex w-full flex-wrap items-center justify-center">
      {users.map((user) => (
        <Spinner
          key={`spinner-${user.id}-${user.isBot ? "bot" : "user"}`}
          battle={battle}
          user={user}
          seat={user.seat}
          currentRound={currentRound}
          type="BATTLE"
          className={getSpinnerClass(user.seat)}
          drops={drops[user.seat]}
          isEnded={isEnded}
        />
      ))}
    </div>
  );
};
