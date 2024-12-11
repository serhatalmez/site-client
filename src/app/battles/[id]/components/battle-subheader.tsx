import { motion } from "framer-motion";
import Image from "next/image";

import { Box } from "@/components/box";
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
    <div className="mb-8 mt-4 flex w-full items-center justify-between text-white max-md:mb-2 max-md:mt-0">
      <Box className="px-4 text-sm">
        {BattlePlayerModeTexts[battle.playerMode]}
      </Box>
      {currentCase ? (
        <motion.div
          key={`${currentCase.id}-currentCase`}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          className="flex items-center"
        >
          <Image
            src={currentCase.imageUrl}
            width={72}
            height={72}
            className="h-[86px] w-[152px]"
            alt="crate"
          />
          <span className="-ml-4 flex flex-col font-semibold">
            <span>{currentCase.name}</span>
            <span className="flex items-center gap-2 text-primary">
              <Icons.Coin />
              {commafy(currentCase.price)}
            </span>
          </span>
        </motion.div>
      ) : (
        <div className="battle-info">{isEnded ? "Finished" : "Preparing"}</div>
      )}
      <BattleModeBadge mode={battle?.mode ?? ""} />
    </div>
  );
};
