"use client";
import React, { useEffect, useState } from "react";

import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { MinesGameStates } from "@/features/mines/constants";
import type { RoundStateInterface } from "@/features/mines/types";
import { soundManager } from "@/features/sound/sound-manager";
import { cn } from "@/lib/utils";

import MinesPostgameScreen from "./screens/mines-postgame-screen";
import MinesTile from "./tile/mines-tile";

type TileData = {
  id: number;
  isMine: boolean;
  isRevealed: boolean;
  isPending: boolean;
};

const TILE_COUNT = 25;

export default function MinesGameContainer({
  tileClickHandler,
  round,
}: {
  tileClickHandler: (index: number) => void;
  round: RoundStateInterface;
}) {
  const [tiles, setTiles] = useState<TileData[]>([]);

  useEffect(() => {
    const newTiles = Array.from({ length: TILE_COUNT }, (_, i) => ({
      id: i,
      isMine:
        round.state === MinesGameStates.PREGAME
          ? false
          : round.mines.includes(i),
      isRevealed:
        round.state === MinesGameStates.PREGAME
          ? false
          : round.revealedTiles.includes(i) || round.isPostGame,
      isPending: round.pendingTiles?.includes(i) || false,
    }));

    setTiles(newTiles);
  }, [round]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const wrapper = document.getElementById("csg-mines-ripple-wrapper");
    if (!wrapper) return;

    soundManager.play(SOUND_KEYS.MINES_TILE_CLICK);

    const ripple = document.createElement("span");
    const rect = wrapper.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    ripple.className = "ripple-effect";
    wrapper.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove());
  };

  return (
    <div
      className={cn(
        "relative flex flex-col text-center items-center justify-center rounded-xl p-6",
      )}
      onClick={handleClick}
    >
      <MinesPostgameScreen round={round} />

      <div
        id="csg-mines-ripple-wrapper"
        className="z-1 pointer-events-none absolute inset-0 overflow-hidden"
      />

      <div
        className={cn(
          "grid grid-cols-5 gap-x-[8px] gap-y-[12px] pb-1 md:pb-0 transition-opacity",
          round.isPostGame && "opacity-20 delay-1000",
        )}
      >
        {tiles.map((tile, i) => (
          <MinesTile
            key={i}
            index={i}
            isMine={tile.isMine}
            isRevealed={tile.isRevealed}
            roundEnded={round.isPostGame}
            isPending={tile.isPending}
            onClick={() => {
              if (round.state !== MinesGameStates.PLAYING) return;

              if (!tile.isRevealed && !tile.isPending) {
                tileClickHandler(i);
              }
            }}
          />
        ))}
      </div>
    </div>
  );
}
