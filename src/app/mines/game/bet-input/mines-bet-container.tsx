"use client";
import { Trans } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { BetInput } from "@/components/bet-input";
import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { useAppStore } from "@/features/app/store";
import { MinesGameStates } from "@/features/mines/constants";
import { cashoutMinesBet, placeMinesBet } from "@/features/mines/domains";
import type {
  MinesInterface,
  RoundStateInterface,
} from "@/features/mines/types";
import { EModalType } from "@/features/modal/types";
import { GameType } from "@/features/site/types";
import { soundManager } from "@/features/sound/sound-manager";
import { useModal } from "@/hooks/useModal";
import Auto from "@/icons/auto.svg";
import Coin from "@/icons/coin.svg";
import Manual from "@/icons/manual.svg";
import { cn } from "@/lib/utils";
import { trackBet } from "@/utils/google";
import { Trans as TransMacro } from "@lingui/react/macro";
import MinesAmountInput from "./mines-amount-input";

function MinesBetContainer({
  round,
  onCashout = () => {},
  onPlaceBet = () => {},
}: {
  round: RoundStateInterface;
  onCashout: (data: MinesInterface) => void;
  onPlaceBet: (data: MinesInterface) => void;
}) {
  const { serverInfo, houseEdge, me } = useAppStore(
    useShallow((state) => ({
      serverInfo: state.serverInfo,
      me: state.me,
      houseEdge: state.houseEdge,
    })),
  );

  const maxBet = serverInfo?.maxBet.MINES || 1000;
  const minBet = 0.1;

  const isActiveGame = round.state === MinesGameStates.PLAYING;

  const [localBetAmount, setLocalBetAmount] = useState<number>(0);
  const [minesAmount, setMinesAmount] = useState<number>(1);

  const loginModal = useModal(EModalType.SSO_MODAL);

  const { mutate: placeBet, isPending: isPlaceBetLoading } = useMutation({
    mutationFn: placeMinesBet,
    onSuccess(res) {
      if (res?.success && res.data) {
        onPlaceBet(res.data);

        trackBet(
          res.data.transactionId,
          houseEdge.MINES,
          GameType.MINES,
          res.data.amount,
        );
      }
    },
  });

  const { mutate: cashout, isPending: isCashoutLoading } = useMutation({
    mutationFn: cashoutMinesBet,
    onSuccess(res) {
      if (res?.success && res.data) {
        onCashout(res.data);
      }
    },
  });

  const handleClick = () => {
    soundManager.play(SOUND_KEYS.MINES_TILE_HOVER);

    if (!me) {
      loginModal.openModal();
      return;
    }

    if (isActiveGame) {
      cashout();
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

  const [selectedTab, setSelectedTab] = useState<"manual" | "auto">("manual");

  return (
    <div className="relative flex w-full flex-col items-start justify-start gap-3 bg-transparent md:gap-6">
      <Tabs
        tabs={[
          {
            name: <TransMacro id="sidebar.mines.tab.manual">Manual</TransMacro>,
            icon: Manual,
          },
          {
            name: <TransMacro id="sidebar.mines.tab.auto">Auto</TransMacro>,
            icon: Auto,
          },
        ]}
        containerClassName="w-full"
        disabled={isActiveGame}
        currentIndex={0}
        variant="gray"
        showContent={false}
      />
      <div className="flex w-full flex-col gap-3">
        <p className="text-xs font-semibold text-light-2">
          <Trans id="minesBetContainer.playAmount">Bet Amount</Trans>
        </p>

        <BetInput
          betAmount={localBetAmount}
          onBetAmountChange={setLocalBetAmount}
          variant="seperated"
          inputVariant="tertiary"
          maxAmount={maxBet}
          minAmount={minBet}
          disabled={isActiveGame}
        />
      </div>
      <div className="flex w-full flex-col gap-3">
        <p className="text-xs font-semibold text-light-2">
          <Trans id="mines.number_of_mines">Number of Mines</Trans>
        </p>
        <MinesAmountInput
          amount={minesAmount}
          updateAmount={handleSetMinesAmount}
          disabled={isActiveGame}
        />
      </div>

      <Button
        variant={isActiveGame ? "green" : "white"}
        className={cn("w-full rounded-lg !bg-green-5")}
        loading={isCashoutLoading || isPlaceBetLoading}
        onClick={() => handleClick()}
        disabled={
          isActiveGame
            ? isCashoutLoading || !round.betAmount || !round.currentMultiplier
            : isPlaceBetLoading ||
              !localBetAmount ||
              localBetAmount < minBet ||
              localBetAmount > maxBet ||
              !minesAmount
        }
      >
        {isActiveGame ? (
          <Trans id="minesBetContainer.cashout">Cashout</Trans>
        ) : (
          <Trans id="minesBetContainer.placeBet">Place Bet</Trans>
        )}
      </Button>
      <div
        className={cn(
          "flex w-full flex-col gap-3 h-0 overflow-hidden -my-3",
          isActiveGame && "h-auto my-0",
        )}
      >
        <p className="text-xs font-semibold text-light-2">
          {/* <Trans id="minesBetContainer.playAmount">Bet Amount</Trans> */}
          Total Profit ({round.currentMultiplier.toFixed(2)}x)
        </p>

        <BetInput
          betAmount={
            (
              round.betAmount * round.currentMultiplier || round.betAmount
            ).toFixed(2) as unknown as number
          }
          onBetAmountChange={() => {}}
          variant="no-buttons"
          inputVariant="tertiary"
          inputClassName="!text-opacity-100 font-bold text-green-1"
          disabled={true}
        />
      </div>
    </div>
  );
}
export default MinesBetContainer;
