"use client";
import { useMutation, useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import GameHeader from "@/components/game-header";
import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { useAppStore } from "@/features/app/store";
import { MinesGameStates } from "@/features/mines/constants";
import { getCurrentSession, selectMinesTile } from "@/features/mines/domains";
import type {
  MinesInterface,
  RoundStateInterface,
} from "@/features/mines/types";
import { GameType } from "@/features/site/types";
import { soundManager } from "@/features/sound/sound-manager";

import { ConfigurableSnow } from "@/components/snow-assets";
import { settings } from "@/utils/settings";
import MinesBetContainer from "./bet-input/mines-bet-container";
import MinesGameContainer from "./mines-game-container";

function MinesClient() {
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );
  const currentTheme = settings.themeName;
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
  const [isBusting, setIsBusting] = useState(false);

  function updateRound(gameInfo: MinesInterface | null, cashout = false) {
    if (!gameInfo) return;

    const isBustedNow =
      gameInfo.state === MinesGameStates.FINISHED &&
      gameInfo.multiplier === 0 &&
      !cashout;

    if (isBustedNow) {
      setIsBusting(true);
    }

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
      revealedTiles: gameInfo.rounds.map((round) => round.field),
      isPostGame:
        gameInfo.state === MinesGameStates.FINISHED &&
        prev.state === MinesGameStates.PLAYING &&
        !isBustedNow,
      isBusted: isBustedNow,
      state: isBustedNow
        ? MinesGameStates.PLAYING
        : gameInfo.state || MinesGameStates.PREGAME,
    }));
  }

  const { data: sessionResponse } = useQuery({
    enabled: !!me,
    queryKey: ["MINES_CURRENT_SESSION"],
    queryFn: getCurrentSession,
  });

  const { mutate: selectTile } = useMutation({
    mutationFn: selectMinesTile,
    onSuccess: (result: { data: MinesInterface | null }, variables) => {
      if (result.data) {
        const gameState: MinesInterface | null = result.data;
        const pickedTile = variables.field;
        if (gameState.state === MinesGameStates.FINISHED) {
          if (gameState.mines.includes(pickedTile)) {
            soundManager.play(SOUND_KEYS.MINES_POSTGAME_BUST);
          }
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

  useEffect(() => {
    if (isBusting) {
      const timer = setTimeout(() => {
        setRound((prev) => ({
          ...prev,
          state: MinesGameStates.FINISHED,
          isPostGame: true,
        }));
        setIsBusting(false);
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [isBusting]);

  return (
    <div className="relative flex w-full flex-col gap-4 transition-all">
      <link rel="preload" href="/assets/mines/images/fish.webp" as="image" />
      <link rel="preload" href="/assets/mines/images/crab.webp" as="image" />
      <link rel="preload" href="/icons/logo-simple.svg" as="image" />

      <GameHeader game={GameType.MINES} />
      <div className="relative flex w-full flex-1 flex-col-reverse items-center justify-center rounded-xl bg-dark-1 md:flex-row md:items-start">
        {settings.eventMode === "xmas" && (
          <ConfigurableSnow
            variant="2" // center
            size="small"
            className="absolute left-6 top-1 z-0 hidden !w-20 -translate-y-1/2 2xl:block"
          />
        )}
        <div className="z-10 p-6 max-md:w-full md:min-w-[360px]">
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

        <div className="relative z-10 w-full overflow-hidden rounded-xl bg-dark-5">
          <MinesGameContainer
            tileClickHandler={(index: number) => {
              if (isBusting || round.isBusted) return;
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
