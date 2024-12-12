import { twMerge } from "tailwind-merge";

import AnimatedNumber from "@/components/animated-number";
import { Icons } from "@/constants/icons";
import type { IBattleUser } from "@/features/battles/types";

interface GameEndStateProps {
  isEnded: boolean;
  user?: IBattleUser;
  amountWon?: (id: string) => number | undefined;
}

export const GameEndState = ({
  isEnded,
  user,
  amountWon,
}: GameEndStateProps) => {
  if (!isEnded || !user) return null;

  const wonAmount = amountWon ? (amountWon(user.id) ?? 0) : 0;
  const hasWon = wonAmount > 0;

  return (
    <div
      className={twMerge(
        "absolute z-10 flex flex-col items-center justify-center text-deposit-green",
        !hasWon && "text-white/40",
      )}
    >
      <span className="flex items-center gap-1">
        <Icons.Coin />
        <AnimatedNumber value={wonAmount} />
      </span>
      <span>{hasWon ? "Won" : "Lost"}</span>
    </div>
  );
};
