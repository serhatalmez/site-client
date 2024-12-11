import React, { useMemo } from "react";
import { twMerge } from "tailwind-merge";
import Spinner from "@/app/battles/[id]/components/spinner";
import type {
  IBattleUser,
  ICase,
  ICaseBattle,
  ICaseSkin,
} from "@/features/battles/types";
import { useAppStore } from "@/features/app/store";
import { useShallow } from "zustand/react/shallow";

interface SpinnerGridProps {
  battle: ICaseBattle;
  users: IBattleUser[];
  currentCrate: ICase;
  currentRound: number;
  amountWon: (id: string) => number | undefined;
}

export const SpinnerGrid: React.FC<SpinnerGridProps> = ({
  battle,
  users,
  currentCrate,
  currentRound,
  amountWon,
}) => {
  const { me, playSound } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      playSound: state.playSound,
    })),
  );


  // Get spinner class based on user seat and battle mode
  const getSpinnerClass = (seat: number): string => {
    const baseClass = "relative flex items-center justify-center";
    const slotClasses = {
      2: "w-full",
      3: seat === 2 ? "w-full" : "",
      4: "",
    };

    const versusClasses = {
      "2vs2": {
        0: "order-0 max-md:order-0",
        1: "order-2 max-md:order-1",
        2: "order-1 max-md:order-2",
        3: "order-3 max-md:order-3",
      },
      "1vs1vs1vs1": {
        0: "order-0 max-md:order-0",
        1: "order-2 max-md:order-1",
        2: "order-1 max-md:order-2",
        3: "order-3 max-md:order-3",
      },
    };

    return twMerge(
      baseClass,
      slotClasses[battle.users.length as keyof typeof slotClasses],
      versusClasses[battle.versus as keyof typeof versusClasses]?.[
        seat as keyof (typeof versusClasses)["2vs2"]
      ],
    );
  };

  return (
    <div className="flex w-full flex-wrap items-center justify-center">
      {users.map((user) => (
        <Spinner
          key={`spinner-${user.id}-${user.isBot ? "bot" : "user"}`}
          battle={battle}
          user={user}
          isSelf={user.id === me?.id}
          seat={user.seat}
          currentCrate={currentCrate}
          currentRound={currentRound}
          useIsEnded={battle.isEnded}
          winning_item={userItems[user.seat]}
          drops={battle.drops?.[user.seat]}
          amountWon={amountWon}
          type="BATTLE"
          slots={battle.slots}
          versus={battle.versus}
          className={getSpinnerClass(user.seat)}
          playSound={playSound}
          isGoldenSpin={battle.isGoldenSpin}
          roundElapsedTime={battle.roundElapsedTime}
        />
      ))}
    </div>
  );
};
