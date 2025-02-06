import { useRouter } from "next/navigation";
import { twMerge } from "tailwind-merge";

import AnimatedNumber from "@/components/animated-number";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import type { EBattleMode } from "@/features/battles/constants";
import { useBattlesStore } from "@/features/battles/store";
import type { IBattleUser, ICaseBattle } from "@/features/battles/types";

interface GameEndStateProps {
  isEnded: boolean;
  user?: IBattleUser;
  amountWon?: number;
  battle?: ICaseBattle;
  seat: number;
}

export const GameEndState = ({
  isEnded,
  user,
  amountWon = 0,
  battle,
  seat,
}: GameEndStateProps) => {
  const router = useRouter();

  if (!isEnded || !user) return null;

  const hasWon = amountWon > 0;

  const createSameBattle = () => {
    if (!battle) return;

    useBattlesStore.setState({
      selectedCases: battle.cases || [],
      selectedVersus: battle.playerMode,
      selectedMode: battle.mode as EBattleMode,
      isGoldenSpin: battle.isGoldenSpin,
    });

    router.push(`/battles/create`);
  };

  return (
    <div className="absolute z-10 flex size-full flex-col items-center justify-center gap-2">
      <div
        className={twMerge(
          "absolute size-32 rounded-full blur-2xl",
          hasWon ? "bg-green-500/30" : "bg-gray-300/30",
        )}
      />
      <span className={twMerge("text-lg font-semibold text-white")}>
        {hasWon ? "Winner" : "Loss"}
      </span>

      <span
        className={twMerge(
          "flex items-center gap-1.5 text-lg",
          hasWon ? "text-green-500" : "text-white/40",
        )}
      >
        <Icons.Coin className="size-3.5" />
        <AnimatedNumber value={amountWon} />
      </span>

      {seat === 0 && (
        <div className="absolute bottom-0 w-full px-12 pb-8">
          <Button onClick={createSameBattle} className="w-full">
            Create Same Battle
          </Button>
        </div>
      )}
    </div>
  );
};
