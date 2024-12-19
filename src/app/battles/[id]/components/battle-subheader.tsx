import { motion } from "framer-motion";
import { twMerge } from "tailwind-merge";

import { Icons } from "@/constants/icons";
import { BattlePlayerModeTexts } from "@/features/battles/constants";
import type { ICase, ICaseBattle } from "@/features/battles/types";
import { commafy } from "@/utils/commafy";

import { BattleModeBadge } from "./battle-mode-badge";

interface BattleSubHeaderProps {
  currentCase: ICase | null;
  battle: ICaseBattle;
}

type BattleState = "PREPARING" | "FINISHED" | "PLAYING";

const States: Record<BattleState, { label: string; color: string }> = {
  PREPARING: {
    label: "Preparing",
    color: "text-foreground",
  },
  FINISHED: {
    label: "Finished",
    color: "text-foreground",
  },
  PLAYING: {
    label: "Playing",
    color: "text-foreground",
  },
} as const;

export const BattleSubHeader: React.FC<BattleSubHeaderProps> = ({
  currentCase,
  battle,
}) => {
  const state = States[battle.state as BattleState];

  return (
    <div className="flex w-full items-center justify-between py-2 text-white">
      <div className="min-w-10 rounded-md bg-gray-secondary px-2 py-1 text-center text-sm font-thin text-foreground shadow-inner-sm">
        {BattlePlayerModeTexts[battle.playerMode]}
      </div>

      <div className="absolute inset-x-0 flex items-center justify-center">
        {currentCase ? (
          <motion.div
            key={`${currentCase.id}-currentCase`}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            className="flex items-center gap-2"
          >
            <span className="-ml-4 flex flex-col">
              <span className="text-sm text-white/60">{currentCase.name}</span>
              <span className="flex items-center gap-1 text-white">
                <Icons.Coin />
                {commafy(currentCase.price)}
              </span>
            </span>
          </motion.div>
        ) : (
          <div className={twMerge("text-lg", States.PLAYING.color)}>
            {state.label}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="flex flex-col items-end justify-center">
          <span className="flex min-w-10 items-center justify-center gap-1 rounded-md bg-gray-secondary px-2 py-1 text-center text-sm font-thin text-foreground shadow-inner-sm">
            <Icons.Coin className="size-3.5" />
            <span className="text-white">{commafy(battle?.joinCost)}</span>
          </span>
        </div>
        <BattleModeBadge mode={battle?.mode ?? ""} />
      </div>
    </div>
  );
};
