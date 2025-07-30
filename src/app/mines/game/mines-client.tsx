"use client";
import { useMutation, useQuery } from "@tanstack/react-query";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { SOUND_KEYS } from "@/constants/sounds";
import { useAppStore } from "@/features/app/store";
import { MinesGameStates } from "@/features/mines/constants";
import { getCurrentSession, selectMinesTile } from "@/features/mines/domains";
import type {
  MinesInterface,
  RoundStateInterface,
} from "@/features/mines/types";
import { soundManager } from "@/features/sound/sound-manager";

import MinesBetContainer from "./bet-input/mines-bet-container";
import MinesHeader from "./header/mines-header";
import MinesGameContainer from "./mines-game-container";
function MinesClient() {
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const [round, setRound] = useState<RoundStateInterface>({
    betAmount: 0,
    minesCount: 1,
    mines: [],
    pendingTiles: [],
    currentMultiplier: 0,
    nextMultiplier: 0,
    revealedTiles: [],
    isBusted: false,
    isPostGame: false,
    state: MinesGameStates.PREGAME,
  });

  const { data: sessionResponse } = useQuery({
    enabled: !!me,
    queryKey: ["MINES_CURRENT_SESSION"],
    queryFn: getCurrentSession,
  });

  const { mutate: selectTile } = useMutation({
    mutationFn: selectMinesTile,
    onSuccess: (result: { data: MinesInterface | null }) => {
      if (result.data) {
        const gameState: MinesInterface | null = result.data;

        if (gameState.state === MinesGameStates.FINISHED) {
          soundManager.play(SOUND_KEYS.MINES_POSTGAME_BUST);
        } else {
          soundManager.play(SOUND_KEYS.MINES_TILE_REVEAL);
        }

        updateRound(gameState);
      }
    },
  });

  useEffect(() => {
    if (!sessionResponse?.data) {
      return;
    }

    updateRound(sessionResponse.data);
  }, [sessionResponse]);

  function updateRound(gameInfo: MinesInterface | null, cashout = false) {
    if (!gameInfo) return;

    setRound((prev) => ({
      betAmount: gameInfo.amount,
      minesCount: gameInfo.minesCount,
      mines: gameInfo.mines || [],
      pendingTiles:
        gameInfo.state !== MinesGameStates.PLAYING
          ? []
          : (prev.pendingTiles || []).filter(
              (tile) => !gameInfo.rounds.some((round) => round.field === tile),
            ),
      currentMultiplier: gameInfo.currentMultiplier || 0,
      nextMultiplier: gameInfo.nextMultiplier || 0,
      revealedTiles: gameInfo.rounds
        .map((round) => round.field)
        .filter((field) => !gameInfo.mines?.includes(field)),
      isPostGame:
        gameInfo.state === MinesGameStates.FINISHED &&
        prev.state === MinesGameStates.PLAYING,
      isBusted:
        gameInfo.state === MinesGameStates.FINISHED &&
        prev.state === MinesGameStates.PLAYING &&
        gameInfo.multiplier === 0 &&
        !cashout,
      state: gameInfo.state || MinesGameStates.PREGAME,
    }));
  }

  return (
    <div className="relative -mt-1 flex size-full max-w-[1048px] flex-col gap-1 px-0 transition-all md:mt-0 md:gap-6">
      <link rel="preload" href="/assets/mines/images/fish.webp" as="image" />
      <link rel="preload" href="/assets/mines/images/crab.webp" as="image" />
      <link rel="preload" href="/icons/logo-simple.svg" as="image" />

      <MinesHeader />
      <div className="flex flex-1 flex-col-reverse items-center justify-center gap-4 transition-all md:flex-row md:items-start">
        <div className="z-10 w-full">
          <MinesBetContainer
            round={round}
            onCashout={(data: MinesInterface) => {
              updateRound(data, true);
            }}
            onPlaceBet={(data: MinesInterface) => {
              updateRound(data);
            }}
          />
        </div>

        <div className="relative z-10 w-full">
          <div className="pointer-events-none  absolute -left-12 top-[75px] z-0 hidden -rotate-12 md:block">
            <Image
              src="/assets/summer/palm-tree.webp"
              alt="Palm tree decoration"
              width={80}
              height={120}
            />
          </div>
          <div className="pointer-events-none absolute -right-6 -top-6 z-0 hidden md:block">
            <Image
              src="/assets/summer/water.webp"
              alt="water decoration"
              width={90}
              height={130}
            />
          </div>
          <MinesGameContainer
            tileClickHandler={(index: number) => {
              setRound((prev) => ({
                ...prev,
                pendingTiles: [...(prev.pendingTiles || []), index],
              }));
              soundManager.play(SOUND_KEYS.MINES_TILE_CLICK);
              selectTile({ field: index });
            }}
            round={round}
          />
        </div>
      </div>
    </div>
  );
}

export default MinesClient;
