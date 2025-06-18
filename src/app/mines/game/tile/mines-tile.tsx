import React, { useEffect, useRef, useState } from "react";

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
  const [clicked, setClicked] = useState(false);
  const [readyToReveal, setReadyToReveal] = useState(false);
  const [prevType, setPrevType] = useState<string | null>(null);

  const type = isRevealed
    ? isMine
      ? "crab"
      : "fish"
    : isMine
      ? "crab"
      : "logo";

  const iconRevealClass =
    isRevealed && readyToReveal
      ? "animate-mines-reveal-tile-icon"
      : isPending
        ? "animate-mines-tile-icon-pending"
        : "";

  const revealClass =
    isRevealed && readyToReveal
      ? type === "crab"
        ? ""
        : "animate-reveal"
      : "";

  const clickAnimationClass =
    clicked && !readyToReveal
      ? "transition-all duration-[.3s] linear animate-mines-tile-click"
      : "";

  useEffect(() => {
    if (clicked) {
      const timeout = setTimeout(() => {
        setReadyToReveal(true);
        setTimeout(onClick, 10);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [clicked]);

  useEffect(() => {
    if (isRevealed && type !== prevType) {
      setPrevType(type);
      setTimeout(() => setPrevType(null), 250);
    }
  }, [isRevealed, type]);

  useEffect(() => {
    if (isRevealed && readyToReveal && !hasPlayedRef.current) {
      hasPlayedRef.current = true;
      soundManager.play(SOUND_KEYS.MINES_TILE_REVEAL);
    }
    if (!isRevealed) {
      hasPlayedRef.current = false;
      setClicked(false);
      setReadyToReveal(false);
    }
  }, [isRevealed, readyToReveal]);

  return (
    <div
      className={cn(
        `group aspect-square w-full translate-y-0 cursor-pointer transition duration-100 hover:-translate-y-[2px] active:translate-y-0`,
        clickAnimationClass,
      )}
      onClick={() => {
        if (!clicked && !isRevealed && !isPending) {
          setClicked(true);
        }
      }}
    >
      <div className="relative isolate size-full">
        <div
          className={`absolute inset-0 z-0 rounded-[14px] shadow-[0px_5px_0px_#272B36] ${edgeStyleMap[type]}`}
        />
        <div
          className={cn(
            `linear relative z-10 flex size-full items-center justify-center rounded-[14px] p-3.5 transition duration-300 group-hover:brightness-125 lg:p-6`,
            innerStyleMap[type],
            revealClass,
          )}
        >
          <div
            className={cn(
              "flex min-size-[85px] items-center justify-center pt-2 text-center lg:pt-1",
              iconRevealClass,
              clickAnimationClass,
              !isPending && isRevealed
                ? "animate-mines-icon-transition"
                : isPending && !isRevealed
                  ? "animate-mines-icon-wait"
                  : "",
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
