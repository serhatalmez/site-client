import React from "react";

import Spinner from "@/app/battles/[id]/components/spinner";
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
  return (
    <div className="flex h-[40rem] w-full items-center justify-center">
      {users.map((user) => (
        <Spinner
          key={`spinner-${user.id}-${user.isBot ? "bot" : "user"}`}
          battle={battle}
          user={user}
          seat={user.seat}
          currentRound={currentRound}
          type="BATTLE"
          drops={drops[user.seat]}
          isEnded={isEnded}
          isVertical={true}
        />
      ))}
    </div>
  );
};
