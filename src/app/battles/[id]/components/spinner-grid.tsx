import { useRouter } from "next/navigation";
import React from "react";

import Spinner from "@/app/battles/[id]/components/spinner";
import type { EBattlePlayerMode } from "@/features/battles/constants";
import { BattleSlots } from "@/features/battles/constants";
import type {
  IBattleUser,
  ICaseBattle,
  ICaseSkin,
} from "@/features/battles/types";
import { cn } from "@/lib/utils";

import { GameOverlay } from "./game-overlay";

interface SpinnerGridProps {
  battle: ICaseBattle;
  users: IBattleUser[];
  drops: ICaseSkin[][];
}

export const SpinnerGrid: React.FC<SpinnerGridProps> = ({
  battle,
  users,
  drops,
}) => {
  const router = useRouter();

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
    <div className="relative flex max-h-[343px] w-full items-center justify-center rounded-lg border border-light-4  bg-gradient-to-b from-dark-main via-gray-secondary-100 to-dark-main md:h-[30rem] md:flex-row">
      {users.map((user, i) => (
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
  );
};
