import { twMerge } from "tailwind-merge";

import Spinner from "@/app/battles/[id]/components/spinner";
import { BattleSlots, EBattlePlayerMode } from "@/features/battles/constants";
import type {
  IBattleUser,
  ICaseBattle,
  ICaseSkin,
} from "@/features/battles/types";

interface CaseSpinnerProps {
  battle: ICaseBattle;
  users: IBattleUser[];
  drops: ICaseSkin[][];
  currentRound: number;
}

const CaseSpinner = ({
  battle,
  users,
  drops,
  currentRound,
}: CaseSpinnerProps) => {
  if (!battle) return null;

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
          user={user}
          seat={user.seat}
          currentRound={currentRound}
          type="SOLO"
          drops={drops[user.seat]}
          className={getSpinnerClass(user.seat)}
        />
      ))}
    </div>
  );
};

export default CaseSpinner;
