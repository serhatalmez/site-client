"use client";
import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { BetInput } from "@/components/bet-input";
import { Button } from "@/components/ui/button";
import { SOUND_KEYS } from "@/constants/sounds";
import { useAppStore } from "@/features/app/store";
import { placeMinesBet } from "@/features/mines/domains";
import type { MinesInterface } from "@/features/mines/types";
import { EModalType } from "@/features/modal/types";
import { soundManager } from "@/features/sound/sound-manager";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";

import MinesAmountInput from "./mines-amount-input";

function MinesBetContainer({
  round,
  onCashout = () => {},
  onPlaceBet = () => {},
}: {
  round;
  onCashout: () => void;
  onPlaceBet: (data: MinesInterface) => void;
}) {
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

  const { mutate: placeBet, isPending: isPlaceBetLoading } = useMutation({
    mutationFn: placeMinesBet,
    onSuccess(res) {
      if (res?.success && res.data) {
        onPlaceBet(res.data);
      }
    },
  });

  const { mutate: cashoutHandler, isPending: isCashoutLoading } = useMutation({
    mutationFn: onCashout,
    onSuccess() {},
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
    <div className="relative flex h-[340px] w-full flex-col items-start justify-start  gap-3 bg-transparent">
      <p className="relative flex w-full justify-start text-sm font-medium text-light-2">
        Play Amount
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

      <Button
        variant={isActiveGame ? "green" : "default"}
        size="sm-icon"
        className="h-[42px] w-full rounded-lg"
        loading={isPending}
        onClick={() => handleClick(isActiveGame)}
      >
        {isActiveGame ? "Cashout" : "Place Bet"}
      </Button>
      {!(
        !isActiveGame ||
        currentCashoutMultiplier <= 0 ||
        currentCashoutAmount <= 0
      ) && (
        <div className=" flex w-full items-center justify-center gap-2.5">
          <p className="font-bold text-green-1">
            {currentCashoutMultiplier.toFixed(2)} x
          </p>

          <span className="flex items-center">
            <Coin className="mx-1 size-4" />
            <p className="font-bold text-white">
              {(currentCashoutAmount * currentCashoutMultiplier).toFixed(2)}
            </p>
          </span>
        </div>
      )}
    </div>
  );
}
export default MinesBetContainer;
