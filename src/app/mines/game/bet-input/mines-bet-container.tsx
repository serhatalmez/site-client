"use client";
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
import MinesManualBetContainer from "./mines-manual-container";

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

  const handlePlay = () => {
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

  const [selectedTab, setSelectedTab] = useState<"manual" | "auto">("manual");

  return (
    <div className="relative flex w-full flex-col items-start justify-start gap-3 bg-transparent md:gap-8">
      <Tabs
        tabs={[
          {
            name: <TransMacro id="sidebar.mines.tab.manual">Manual</TransMacro>,
            icon: Manual,
            content: (
              <MinesManualBetContainer
                data={{
                  localBetAmount,
                  setLocalBetAmount,
                  maxBet,
                  minBet,
                  isActiveGame,
                  minesAmount,
                  setMinesAmount,
                  round,
                  onPlaceBet,
                  onCashout,
                  isCashoutLoading,
                  isPlaceBetLoading,
                  handlePlay,
                }}
              />
            ),
          },
          {
            name: <TransMacro id="sidebar.mines.tab.auto">Auto</TransMacro>,
            icon: Auto,
            content: (
              // coming soon
              <div className="flex h-36 w-full items-center justify-center gap-3 rounded-lg bg-dark-2">
                <p className="text-xs font-medium text-light-3">
                  <TransMacro id="mines.autoComingSoon">
                    Auto mode coming soon!
                  </TransMacro>
                </p>
              </div>
            ),
          },
        ]}
        contentClassName="h-full overflow-visible"
        containerClassName="w-full"
        disabled={isActiveGame}
        currentIndex={0}
        variant="gray"
      />
    </div>
  );
}
export default MinesBetContainer;
