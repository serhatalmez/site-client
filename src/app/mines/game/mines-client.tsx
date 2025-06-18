"use client";
import { useMutation, useQuery } from "@tanstack/react-query";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { SOUND_KEYS } from "@/constants/sounds";
import { useAppStore } from "@/features/app/store";
import { MinesGameStates } from "@/features/mines/constants";
import { getCurrentSession, selectMinesTile } from "@/features/mines/domains";
import type {
  MinesInterface,
  RoundStateInterface,
} from "@/features/mines/types";
import { EModalType } from "@/features/modal/types";
import { soundManager } from "@/features/sound/sound-manager";
import { useModal } from "@/hooks/useModal";

import MinesBetContainer from "./bet-input/mines-bet-container";
import MinesHeader from "./header/mines-header";
import MinesGameContainer from "./mines-game-container";
function MinesClient() {
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const loginModal = useModal(EModalType.SSO_MODAL);

  const [round, setRound] = useState<RoundStateInterface>({
    betAmount: 0,
    minesCount: 1,
    mines: [],
    currentMultiplier: 0,
    nextMultiplier: 0,
    revealedTiles: [],
    isPostGame: false,
    state: MinesGameStates.PREGAME,
  });

  const [isPostGame, setIsPostGame] = useState(false);

  const [mineIdx, setMineIdx] = useState<number[]>([]);
  const [revealedTiles, setRevealedTiles] = useState<number[]>([]);

  const currentGameCoinAmountRef = useRef<number>(0);
  const currentGameMultiplierRef = useRef<number>(0);
  const currentGameNextMultiplierRef = useRef<number>(0);

  const { data: sessionResponse } = useQuery({
    enabled: !!me,
    queryKey: ["MINES_CURRENT_SESSION"],
    queryFn: getCurrentSession,
  });

  const { mutate: selectTile } = useMutation({
    mutationFn: selectMinesTile,
    onSuccess: (result) => {
      if (result.data) {
        const gameState: MinesInterface | null = result.data;

        soundManager.play(SOUND_KEYS.MINES_TILE_REVEAL);

        updateRound(gameState);
      }
    },
  });

  useEffect(() => {
    if (!sessionResponse?.data) {
      return;
    }

    updateRound(sessionResponse.data);
  }, [sessionResponse, updateRound]);

  function updateRound(gameInfo: MinesInterface | null) {
    if (!gameInfo) return;

    setRound((prev) => ({
      betAmount: gameInfo.amount,
      minesCount: gameInfo.minesCount,
      mines: gameInfo.mines || [],
      currentMultiplier: gameInfo.currentMultiplier || 0,
      nextMultiplier: gameInfo.nextMultiplier || 0,
      revealedTiles: gameInfo.rounds
        .map((round) => round.field)
        .filter((field) => !gameInfo.mines?.includes(field)),
      isPostGame:
        gameInfo.state === MinesGameStates.FINISHED &&
        prev.state === MinesGameStates.PLAYING,
      state: gameInfo.state || MinesGameStates.PREGAME,
    }));

    if (state === MinesGameStates.FINISHED) {
      if (round.state !== MinesGameStates.PREGAME) {
        setIsPostGame(true);
      }
    }
  }

  return (
    <div className="relative flex size-full max-w-[1048px] flex-col gap-3 px-0 transition-all md:gap-6">
      <link rel="preload" href="/assets/mines/images/fish.webp" as="image" />
      <link rel="preload" href="/assets/mines/images/crab.webp" as="image" />
      <link rel="preload" href="/icons/logo-simple.svg" as="image" />

      <MinesHeader />
      <div className="flex flex-1 flex-col items-center justify-center gap-0 transition-all md:flex-row md:items-start md:gap-4">
        <div className="z-10 w-full">
          <MinesBetContainer
            round={round}
            onCashout={cashOutBet}
            onPlaceBet={(data: MinesInterface) => {
              updateGameStateFromSession(data, prevGameStateRef);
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
            tileClickHandler={handleMineClick}
            isPostGame={isPostGame}
            mineLocations={mineIdx}
            revealedTiles={revealedTiles}
            currentCashoutMultiplier={currentGameMultiplierRef.current}
            currentCashoutAmount={currentGameCoinAmountRef.current}
          />
        </div>
      </div>
    </div>
  );
}

export default MinesClient;
