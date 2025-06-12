import React, { useRef } from "react";

import { SOUND_KEYS } from "@/constants/sounds";
import { soundManager } from "@/features/sound/sound-manager";
import { cn } from "@/lib/utils";

import { edgeStyleMap, iconMap, innerStyleMap } from "./tile-styles";

type MinesTileProps = {
  isMine: boolean;
  onClick: () => void;
  isRevealed: boolean;
  isPending: boolean;
};

interface ConfettiRef {
  trigger: (options: { color: string }) => void;
}

function MinesTile({ isMine, onClick, isRevealed, isPending }: MinesTileProps) {
  const hasPlayedRef = useRef(false);

  const type = isRevealed
    ? isMine
      ? "crab"
      : "fish"
    : isMine
      ? "crab"
      : "logo";

  const revealClass = isRevealed
    ? type === "crab"
      ? ""
      : "animate-reveal"
    : isPending
      ? "animate-pulse animate-mines-tile-pending"
      : "";

  const iconRevleadClassMap = isRevealed ? "animate-reveal-tile-icon" : "";

  if (isRevealed && !hasPlayedRef.current) {
    hasPlayedRef.current = true;
    soundManager.play(SOUND_KEYS.MINES_TILE_REVEAL);
  } else if (!isRevealed) {
    hasPlayedRef.current = false;
  }

  return (
    <div
      className="group aspect-square w-full translate-y-0 cursor-pointer transition duration-100 hover:-translate-y-[2px] active:translate-y-0"
      onClick={onClick}
    >
      <div className="relative isolate size-full">
        <div
          className={`absolute inset-0 z-0 rounded-[14px] shadow-[0px_5px_0px_#272B36] ${edgeStyleMap[type]}`}
        />

        <div
          className={`linear relative z-10 flex size-full items-center justify-center rounded-[14px] p-3.5 transition duration-300 group-hover:brightness-125 lg:p-6
    ${innerStyleMap[type]} 
    ${revealClass}
    `}
        >
          <div
            className={cn(
              `flex size-12 items-center justify-center pt-2 text-center lg:pt-1 ${iconRevleadClassMap}`,
            )}
          >
            {iconMap[type]}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MinesTile;
