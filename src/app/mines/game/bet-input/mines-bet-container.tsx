"use client";
import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { BetInput } from "@/components/bet-input";
import { SOUND_KEYS } from "@/constants/sounds";
import { useAppStore } from "@/features/app/store";
import { placeMinesBet } from "@/features/mines/domains";
import { EModalType } from "@/features/modal/types";
import { soundManager } from "@/features/sound/sound-manager";
import { useModal } from "@/hooks/useModal";

import MinesAmountInput from "./mines-amount-input";
import MinesBetButton from "./mines-bet-button";
import MinesCashoutDisplay from "./mines-cashout-display";

interface MinesBetContainerProps {
  isOfflineMode: boolean;
  isActiveGame: boolean;
  currentCashoutMultiplier: number;
  currentCashoutAmount: number;
  cashoutHandler: () => void;
}

function MinesBetContainer({
  isOfflineMode,
  isActiveGame,
  currentCashoutMultiplier = 0,
  currentCashoutAmount = 0,
  cashoutHandler = () => {},
}: MinesBetContainerProps) {
  const { serverInfo } = useAppStore(
    useShallow((state) => ({
      serverInfo: state.serverInfo,
    })),
  );

  const maxBet = serverInfo?.maxBet.MINES || 1000;
  const minBet = 0.1;

  const [localBetAmount, setLocalBetAmount] = useState<number>(0);
  const [minesAmount, setMinesAmount] = useState<number>(1);

  const loginModal = useModal(EModalType.SSO_MODAL);

  const { mutate: placeBet, data: betData } = useMutation({
    mutationFn: placeMinesBet,
  });

  const handleClick = (isCashout: boolean) => {
    soundManager.play(SOUND_KEYS.MINES_TILE_HOVER);
    if (isOfflineMode) {
      loginModal.openModal();
      return;
    }

    if (isActiveGame && isCashout) {
      cashoutHandler();
      return;
    }

    placeBet({
      amount: localBetAmount,
      mines: minesAmount,
    });
  };

  function handleSetMinesAmount(amount: number) {
    soundManager.play(SOUND_KEYS.MINES_TILE_HOVER);
    setMinesAmount(amount);
  }

  return (
    <div className="relative flex h-[340px] flex-col items-start justify-start  gap-3 bg-transparent md:w-[360px]">
      <p className="relative ml-1 flex w-full justify-start text-sm text-light-2 ">
        Bet Amout
      </p>

      <BetInput
        betAmount={localBetAmount}
        onBetAmountChange={setLocalBetAmount}
        type="mines"
        maxAmount={maxBet}
        minAmount={minBet}
        buttonPressSound={true}
        inputClassName="w-full bg-dark-4 flex items-center justify-center rounded-lg"
      />

      <MinesAmountInput
        amount={minesAmount}
        updateAmount={handleSetMinesAmount}
      />

      <MinesBetButton
        handleClick={handleClick}
        isActiveGame={isActiveGame}
        currentCashoutMultiplier={currentCashoutMultiplier}
        currentCashoutAmount={currentCashoutAmount}
      />

      <MinesCashoutDisplay
        isActiveGame={isActiveGame}
        currentCashoutMultiplier={currentCashoutMultiplier}
        currentCashoutAmount={currentCashoutAmount}
      />
    </div>
  );
}
export default MinesBetContainer;
