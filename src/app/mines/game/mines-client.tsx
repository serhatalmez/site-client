"use client";
import { useMutation } from "@tanstack/react-query";
import React, { useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { SOUND_KEYS } from "@/constants/sounds";
import { useAppStore } from "@/features/app/store";
import { MinesGameStates } from "@/features/mines/constants";
import {
  cashoutMinesBet,
  getCurrentSession,
  selectMinesTile,
} from "@/features/mines/domains";
import type { MinesInterface } from "@/features/mines/types";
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

  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [isActiveGame, setIsActiveGame] = useState(false);
  const [isPostGame, setIsPostGame] = useState(false);
  const [isPregame, setIsPregame] = useState(true);

  const [totalTilesRevealed, setTotalTilesRevealed] = useState<number>(0);
  const [mineIdx, setMineIdx] = useState<number[]>([]);
  const [revealedTiles, setRevealedTiles] = useState<number[]>([]);
  const prevGameStateRef = useRef<MinesGameStates>(MinesGameStates.PREGAME);
  const [isBusted, setIsBusted] = useState(false);

  useEffect(() => {
    if (isPostGame || isPregame) {
      setIsActiveGame(false);
    }
  }, [isPostGame, isPregame]);
  useEffect(() => {
    const fetchSession = async () => {
      if (!me) {
        setIsOfflineMode(true);
        setIsActiveGame(false);
        return;
      }

      if (isActiveGame) return;

      try {
        const gameInfo = await getCurrentSession();
        if (!gameInfo) return;

        updateGameStateFromSession(gameInfo, prevGameStateRef);
      } catch (err) {
        setIsOfflineMode(true);
        setIsActiveGame(false);
      }
    };

    fetchSession();
  }, [me]);

  function updateGameStateFromSession(
    gameInfo: MinesInterface | null,
    prevGameStateRef: React.MutableRefObject<MinesGameStates>,
    isCashout: boolean = false,
  ) {
    if (!gameInfo) {
      setIsOfflineMode(true);
      setIsActiveGame(false);
      return;
    }
    const { state, rounds, mines } = gameInfo;

    setTotalTilesRevealed(rounds.length);
    setRevealedTiles(
      rounds
        .map((round) => round.field)
        .filter((field) => !mines?.includes(field)),
    );
    setMineIdx(mines || []);

    setIsOfflineMode(false);
    setIsPregame(false);

    if (state === MinesGameStates.FINISHED) {
      if (prevGameStateRef.current !== MinesGameStates.PREGAME) {
        setIsBusted(isCashout ? false : true);
        setIsPostGame(true);
      }
      setIsActiveGame(false);
    } else if (state === MinesGameStates.PLAYING) {
      prevGameStateRef.current = state;
      setIsPregame(false);
      setIsPostGame(false);
      setIsActiveGame(true);
    }
  }

  async function handleMineClick(index: number) {
    soundManager.play(SOUND_KEYS.MINES_TILE_CLICK);
    if (isOfflineMode) {
      loginModal.openModal();
      return;
    }

    if (!isActiveGame) return;

    try {
      const result = await selectMinesTile({ field: index });
      if (result && result.success && result.data) {
        const gameState: MinesInterface | null = result.data;

        updateGameStateFromSession(gameState, prevGameStateRef);
      } else {
      }
    } catch (err) {}
  }

  const { mutate: cashOutBet, data: cashoutData } = useMutation({
    mutationFn: cashoutMinesBet,
    onSuccess: (cashoutData) => {
      if (cashoutData && cashoutData.success) {
        updateGameStateFromSession(cashoutData.data, prevGameStateRef, true);
      }
    },
  });

  return (
    <div className="relative flex size-full flex-col gap-3 px-0 transition-all md:gap-6 xl:px-24">
      <MinesHeader />
      <div className="flex flex-1 flex-col items-center justify-center  gap-0 transition-all md:flex-row md:items-start  md:gap-4">
        <MinesBetContainer
          isOfflineMode={isOfflineMode}
          isActiveGame={isActiveGame}
          currentCashoutMultiplier={0}
          currentCashoutAmount={0}
          cashoutHandler={cashOutBet}
        />
        <MinesGameContainer
          isOfflineMode={isOfflineMode}
          tileClickHandler={handleMineClick}
          isPostGame={isPostGame}
          gameState={prevGameStateRef.current}
          mineLocations={mineIdx}
          revealedTiles={revealedTiles}
          isBust={isBusted}
        />
      </div>
    </div>
  );
}

export default MinesClient;
