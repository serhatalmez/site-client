import React, { useEffect, useRef } from "react";

import { SOUND_KEYS } from "@/constants/sounds";
import { soundManager } from "@/features/sound/sound-manager";
import CoinIcon from "@/icons/coin.svg";

export default function MinesPostgameScreen({
  isBust,
  showPostgameScreen,
  winAmount = 0,
  winMultiplier = 0,
}: {
  showPostgameScreen: boolean;
  isBust: boolean;
  winAmount: number;
  winMultiplier: number;
}) {
  const hasSoundPlayedRef = useRef(false);

  useEffect(() => {
    if (hasSoundPlayedRef.current) return;
    hasSoundPlayedRef.current = true;

    if (isBust) {
      soundManager.play(SOUND_KEYS.MINES_POSTGAME_BUST);
      // soundManager.play(SOUND_KEYS.SMALL_BASS_BOOM);
    } else {
      soundManager.play(SOUND_KEYS.MINES_POSTGAME_WIN);
    }
  }, [showPostgameScreen]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.classList.remove("blur-pulse");
    void e.currentTarget.offsetWidth;
    e.currentTarget.classList.add("blur-pulse");
  };

  if (!showPostgameScreen) {
    return null;
  }

  const realAmount = winAmount || 0;
  const realMultiplier = winMultiplier || 0;

  const calcAmount = (realAmount * realMultiplier).toFixed(2);

  if (isBust) {
    return (
      <div
        className="blur-pulse pointer-events-auto absolute inset-0 z-10 flex flex-col items-center justify-center bg-dark-3/40 backdrop-blur-[3px]"
        onClick={handleClick}
      >
        <div className="absolute  z-30 h-[30%] w-2/5 rounded-full bg-red-2 opacity-30 blur-2xl" />

        <div className="relative z-30 text-5xl font-bold text-red-2">
          0.00 x
        </div>
        <div className="z-30 flex items-center">
          <CoinIcon className="mx-1 size-4" />
          <p className="text-[1rem] font-bold text-white">{0}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-auto absolute inset-0 z-10 flex flex-col items-center justify-center bg-dark-3/25 backdrop-blur-[1px]">
      {" "}
      <div className="absolute z-10 h-[30%] w-2/5 rounded-full bg-green-2 opacity-30 blur-2xl" />
      <div className="relative z-10 text-5xl font-bold text-green-2">
        {realMultiplier.toFixed(2)} x
      </div>
      <div className="z-30 flex items-center">
        <CoinIcon className="mx-1 size-4" />
        <p className="text-[1rem] font-bold text-white">{calcAmount}</p>
      </div>
    </div>
  );
}
