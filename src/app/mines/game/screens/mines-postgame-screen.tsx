import React, { useEffect, useMemo } from "react";

import { SOUND_KEYS } from "@/features/app/constants/sounds";
import type { RoundStateInterface } from "@/features/mines/types";
import { soundManager } from "@/features/sound/sound-manager";
import CoinIcon from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { CoinDisplayer } from "@/components/coin-displayer";
import { SlidingNumber } from "@/components/sliding-number";
import { AnimatePresence } from "motion/react";
import { motion } from "motion/react";
import { GlowEffect } from "@/components/glow-effect";

export default function MinesPostgameScreen({
  round,
}: {
  round: RoundStateInterface;
}) {
  useEffect(() => {
    if (round.isPostGame) {
      soundManager.play(SOUND_KEYS.MINES_POSTGAME_WIN);
    }
  }, [round.isPostGame]);

  const realAmount = round.betAmount || 0;
  const realMultiplier = round.currentMultiplier || 0;

  const calcAmount = useMemo(() => {
    if (round.isBusted) return 0;
    if (!round.isPostGame) return 0;

    return realAmount * realMultiplier;
  }, [realAmount, realMultiplier, round.isBusted, round.isPostGame]);

  return (
    <AnimatePresence>
      {round.isPostGame && (
        <motion.div
          className={
            "absolute inset-0 z-10 flex flex-col items-center justify-center select-none gap-1"
          }
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 1 } }}
          exit={{ opacity: [0], transition: { duration: 0 } }}
          transition={{ duration: 0.5, ease: [0.08, 0.82, 0.17, 1] }}
        >
          <GlowEffect
            colors={["#00FF6A"]}
            blur={"stronger"}
            mode="breathe"
            className={cn(
              "absolute inset-0 opacity-15",
              round.isBusted && "hidden",
            )}
          />
          <span
            className={cn(
              "inline-flex relative z-10 text-6xl font-semibold",
              round.isBusted ? "text-red-2" : "text-green-1",
            )}
          >
            <SlidingNumber value={round.isBusted ? 0 : realMultiplier} />x
          </span>
          <CoinDisplayer size={"lg"} amount={calcAmount} animate />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
