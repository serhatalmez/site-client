import React, { useEffect, useRef } from "react";

import { SOUND_KEYS } from "@/constants/sounds";
import { soundManager } from "@/features/sound/sound-manager";

export default function MinesPostgameScreen({
  isBust,
  showPostgameScreen,
}: {
  showPostgameScreen: boolean;
  isBust: boolean;
}) {
  const hasSoundPlayedRef = useRef(false);

  useEffect(() => {
    if (hasSoundPlayedRef.current) return;
    hasSoundPlayedRef.current = true;

    if (isBust) {
      soundManager.play(SOUND_KEYS.BATTLE_POSTGAME_WIN);
      soundManager.play(SOUND_KEYS.SMALL_BASS_BOOM);
    } else {
      soundManager.play(SOUND_KEYS.MINES_POSTGAME_WIN);
    }
  }, [showPostgameScreen]);

  if (!showPostgameScreen) {
    return null;
  }
  if (isBust) {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="absolute z-10 h-16 w-40 rounded-full bg-red-2 opacity-60 blur-2xl" />

        <div className="relative z-10 text-5xl font-bold text-red-2">
          0.00 x
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="absolute z-10 h-16 w-40 rounded-full bg-green-2 opacity-60 blur-2xl" />

      <div className="relative z-10 text-5xl font-bold text-green-2">
        0.00 x
      </div>
    </div>
  );
}
