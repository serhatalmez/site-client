import { motion } from "framer-motion";
import Image from "next/image";

import { Icons } from "@/constants/icons";
import { BattlePlayerModeTexts } from "@/features/battles/constants";
import type { ICase, ICaseBattle } from "@/features/battles/types";
import { commafy } from "@/utils/commafy";

import { BattleModeBadge } from "./battle-mode-badge";

interface BattleSubHeaderProps {
  currentCase: ICase | null;
  isEnded: boolean;
  battle: ICaseBattle;
}

export const BattleSubHeader: React.FC<BattleSubHeaderProps> = ({
  currentCase,
  isEnded,
  battle,
}) => {
  return (
    <div className="flex h-16 w-full items-center justify-between rounded-md border-gray-b bg-dark-secondary px-4 text-white">
      <div className="font-thin">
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
          <div className="text-lg font-semibold uppercase tracking-wide text-white/40">
            {isEnded ? "Finished" : "Preparing"}
          </div>
        )}
      </div>

      <BattleModeBadge mode={battle?.mode ?? ""} />
    </div>
  );
};
