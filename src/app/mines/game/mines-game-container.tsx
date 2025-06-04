"use client";
import React, { useEffect, useState } from "react";

import { MinesGameStates } from "@/features/mines/constants";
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
}

type TileData = {
  id: number;
  isMine: boolean;
  isRevealed: boolean;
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
    }));
    setTiles(newTiles);
  }, [mineLocations, revealedTiles]);

  return (
    <div
      className={cn(
        "relative flex lg:w-[560px] max-size-[560px] bg-dark-2 border-dark-1",
        "border-2 rounded-[24px] text-center items-center justify-center",
        "md:p-6 p-3 overflow-hidden",
      )}
    >
      {isPostGame && (
        <MinesPostgameScreen isBust={isBust} showPostgameScreen={isPostGame} />
      )}

      <div className="grid grid-cols-5 gap-[10px]">
        {tiles.map((tile, i) => (
          <MinesTile
            key={i}
            isMine={tile.isMine}
            isRevealed={tile.isRevealed}
            onClick={() => tileClickHandler(i)}
          />
        ))}
      </div>
    </div>
  );
}
