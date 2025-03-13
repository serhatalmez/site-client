import { motion } from "framer-motion";
import { twMerge } from "tailwind-merge";

import AnimatedNumber from "@/components/animated-number";
import { Icons } from "@/constants/icons";
import type { IBattleUser } from "@/features/battles/types";

interface GameEndStateProps {
  isEnded: boolean;
  user?: IBattleUser;
  amountWon?: number;
}

export const GameEndState = ({
  isEnded,
  user,
  amountWon = 0,
}: GameEndStateProps) => {
  if (!isEnded || !user) return null;

  const hasWon = amountWon > 0;

  return (
    <motion.div
      className="absolute z-10 flex flex-col items-center justify-center gap-2 size-full max-md:text-xs"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <motion.div
        className={twMerge(
          "absolute size-24 rounded-full blur-3xl max-md:size-16 max-md:blur-2xl",
          hasWon ? "bg-green-500/30" : "bg-red-500/30",
        )}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      />
      <span className={twMerge("text-white")}>
        {hasWon ? "Winner" : "Loss"}
      </span>

      <span
        className={twMerge(
          "flex items-center gap-1.5 text-xl max-md:text-xs",
          hasWon ? "text-green-500" : "text-red-500",
        )}
      >
        <Icons.Coin className="size-4" />
        <AnimatedNumber value={amountWon} />
      </span>
    </motion.div>
  );
};
