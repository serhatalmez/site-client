"use client";
import React, { useEffect, useState } from "react";

import { SOUND_KEYS } from "@/constants/sounds";
import { MinesGameStates } from "@/features/mines/constants";
import { soundManager } from "@/features/sound/sound-manager";
import { cn } from "@/lib/utils";

import MinesPostgameScreen from "./screens/mines-postgame-screen";
import MinesTile from "./tile/mines-tile";

interface ContainerProps {
  isOfflineMode: boolean;
  tileClickHandler: (index: number) => void;
  gameState: MinesGameStates;
  mineLocations: number[];
  revealedTiles: number[];
  isPostGame: boolean;
  isBust: boolean;
  currentCashoutMultiplier: number;
  currentCashoutAmount: number;
}

type TileData = {
  id: number;
  isMine: boolean;
  isRevealed: boolean;
  isPending: boolean;
};

const TILE_COUNT = 25;
const MINE_CHANCE = 0.15;

export default function MinesGameContainer({
  isOfflineMode,
  tileClickHandler,
  gameState,
  mineLocations,
  revealedTiles,
  isPostGame = false,
  isBust = false,
  currentCashoutMultiplier = 0,
  currentCashoutAmount = 0,
}: ContainerProps) {
  const [tiles, setTiles] = useState<TileData[]>([]);

  useEffect(() => {
    const newTiles = Array.from({ length: TILE_COUNT }, (_, i) => ({
      id: i,
      isMine:
        gameState === MinesGameStates.PREGAME
          ? false
          : mineLocations.includes(i),
      isRevealed:
        gameState === MinesGameStates.PREGAME
          ? false
          : revealedTiles.includes(i),
      isPending: false,
    }));
    setTiles(newTiles);
  }, [mineLocations, revealedTiles]);

  function markTilePending(index: number) {
    setTiles((prev) =>
      prev.map((tile) =>
        tile.id === index ? { ...tile, isPending: true } : tile,
      ),
    );
  }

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
        "relative flex lg:w-[630px] w-full lg:max-size-[630px] bg-dark-2 border-dark-1",
        "border-2 rounded-[24px] text-center items-center justify-center",
        "md:p-4 p-3 overflow-hidden",
      )}
      onClick={handleClick}
    >
      {isPostGame && (
        <MinesPostgameScreen
          isBust={isBust}
          showPostgameScreen={isPostGame}
          winAmount={currentCashoutAmount}
          winMultiplier={currentCashoutMultiplier}
        />
      )}
      <div
        id="csg-mines-ripple-wrapper"
        className="z-1 pointer-events-none absolute inset-0 overflow-hidden"
      />

      <div className="grid size-full grid-cols-5 gap-x-[8px] gap-y-[10px]">
        {tiles.map((tile, i) => (
          <MinesTile
            key={i}
            isMine={tile.isMine}
            isRevealed={tile.isRevealed}
            isPending={tile.isPending}
            onClick={() => {
              if (isOfflineMode || gameState !== MinesGameStates.PLAYING)
                return;

              if (!tile.isRevealed && !tile.isPending) {
                markTilePending(i);
                tileClickHandler(i);
              }
            }}
          />
        ))}
      </div>
    </div>
  );
}
