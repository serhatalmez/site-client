import { motion } from "framer-motion";
import Image from "next/image";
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
    color: "text-white/40 text-glow-white/40",
  },
  FINISHED: {
    label: "Finished",
    color: "text-white/40 text-glow-white/40",
  },
  PLAYING: {
    label: "Playing",
    color: "text-white text-glow-white",
  },
} as const;

export const BattleSubHeader: React.FC<BattleSubHeaderProps> = ({
  currentCase,
  battle,
}) => {
  const state = States[battle.state as BattleState];

  return (
    <div className="flex h-16 w-full items-center justify-between rounded-md border-gray-b bg-dark-secondary px-4 text-white">
      <div className="text-sm font-thin">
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
            <Image
              src={currentCase.imageUrl}
              width={72}
              height={120}
              className="h-[50px] w-auto"
              alt="crate"
            />
            <span className="-ml-4 flex flex-col">
              <span className="text-sm text-white/60">{currentCase.name}</span>
              <span className="flex items-center gap-1 text-white">
                <Icons.Coin />
                {commafy(currentCase.price)}
              </span>
            </span>
          </motion.div>
        ) : (
          <div
            className={twMerge("text-lg font-semibold", States.PLAYING.color)}
          >
            {state.label}
          </div>
        )}
      </div>

      <BattleModeBadge mode={battle?.mode ?? ""} />
    </div>
  );
};
