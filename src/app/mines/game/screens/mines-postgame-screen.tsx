import React, { useEffect } from "react";

import { SOUND_KEYS } from "@/features/app/constants/sounds";
import type { RoundStateInterface } from "@/features/mines/types";
import { soundManager } from "@/features/sound/sound-manager";
import CoinIcon from "@/icons/coin.svg";
import { cn } from "@/lib/utils";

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

  const calcAmount = (realAmount * realMultiplier).toFixed(2);

  return (
    <div
      className={cn(
        "absolute inset-0 z-10 flex flex-col items-center justify-center",
        round.isPostGame
          ? "opacity-100 pointer-events-auto transition-opacity duration-300 ease-ultra-ease-in "
          : "opacity-0 pointer-events-none",
      )}
    >
      <div
        className={cn(
          "absolute z-10 size-[150px] rounded-full opacity-40 blur-[64px]",
          round.isBusted ? "bg-red-2" : "bg-green-1",
        )}
      />
      <div
        className={cn(
          "relative z-10 text-5xl font-bold",
          round.isBusted ? "text-red-2" : "text-green-1",
        )}
      >
        {round.isBusted ? "0.00" : realMultiplier.toFixed(2)} x
      </div>
      <div className="z-30 mt-3 flex items-center gap-1">
        <CoinIcon className="size-3.5" />
        <p className="font-bold text-white">
          {round.isBusted ? 0 : calcAmount}
        </p>
      </div>
    </div>
  );
}
