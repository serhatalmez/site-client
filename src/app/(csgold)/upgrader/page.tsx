"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { useAppStore } from "@/features/app/store";
import { soundManager } from "@/features/sound/sound-manager";
import { UPGRADER_QUERY_KEYS } from "@/features/upgrader/constants";
import { getUpgraderSkins, placeUpgraderBet } from "@/features/upgrader/domain";
import type {
  RollType,
  UpgraderBet,
  UpgraderBetResponseInterface,
  UpgraderGameInfo,
  UpgraderResultType,
  UpgraderSkinInterface,
} from "@/features/upgrader/types";
import { calculateOdds } from "@/utils/calculate-odds";
import { calculateWager } from "@/utils/calculate-wager";

import UpgraderHeader from "./components/upgrader-header";
import UpgraderInput from "./components/upgrader-input";
import UpgraderItemsList from "./game/upgrader-items-list";
import UpgraderResult from "./game/upgrader-result";
import UpgraderWheel from "./game/upgrader-wheel";
import GameHeader from "@/components/game-header";
import { GameType } from "@/features/site/types";

export default function Upgrader() {
  const [playAmount, setPlayAmount] = useState(0);
  const [rollType, setRollType] = useState<RollType>("OVER");
  const [selectedSkin, setSelectedSkin] =
    useState<UpgraderSkinInterface | null>(null);
  const [gameInfo, setGameInfo] = useState<UpgraderGameInfo>({
    rolling: false,
    finished: false,
    winningGame: false,
    fastAnimation: false,
  });
  const [minMaxBet, setMinMaxBet] = useState<{ min: number; max: number }>({
    min: 0.01,
    max: 1000,
  });
  const [fastMode, setFastMode] = useState(false);
  const [resultType, setResultType] = useState<UpgraderResultType>("empty");

  const disabled = useMemo(() => {
    return gameInfo.rolling || !selectedSkin;
  }, [gameInfo.rolling, selectedSkin]);

  const inputDisabled = useMemo(() => {
    return gameInfo.rolling;
  }, [gameInfo.rolling]);

  const odds = useMemo(() => {
    if (!selectedSkin?.price) return 0;
    return calculateOdds(selectedSkin.price, playAmount);
  }, [selectedSkin?.price, playAmount]);

  const playMultiplier = useMemo(() => {
    if (!selectedSkin?.price || playAmount <= 0) return 1;
    return parseFloat((selectedSkin.price / playAmount).toFixed(2));
  }, [selectedSkin?.price, playAmount]);

  const { serverInfo } = useAppStore(
    useShallow((state) => ({
      serverInfo: state.serverInfo,
    })),
  );

  const { data: initialData } = useQuery({
    queryKey: [UPGRADER_QUERY_KEYS.SKINS],
    queryFn: getUpgraderSkins,
  });

  useEffect(() => {
    if (!selectedSkin) {
      setPlayAmount(0);
      return;
    }
  }, [selectedSkin]);

  const handleSetOdds = (newOdds: number) => {
    if (newOdds < 0 || newOdds > 100) return; // Validate odds
    let newAmount = calculateWager(selectedSkin?.price || 0, newOdds);

    newAmount = Math.min(newAmount, minMaxBet.max);
    newAmount = Math.max(newAmount, minMaxBet.min);
    setPlayAmount(newAmount);
  };

  const handleSpinEnd = () => {
    if (!gameInfo) return;
    setResultType(gameInfo.winningGame ? "success" : "fail");
    setGameInfo((prev) => ({
      ...prev,
      rolling: false,
      finished: true,
    }));
    if (gameInfo.winningGame) {
      soundManager.play(SOUND_KEYS.UPGRADER_SPARKLE);
    }
  };

  const handleSelectSkin = (skin: UpgraderSkinInterface, value: number) => {
    if (gameInfo.rolling) return; // Prevent selecting skin while rolling
    if (!skin || value <= 0) {
      setSelectedSkin(null);
      setResultType("empty");
      return;
    }
    if (selectedSkin?.id === skin.id && selectedSkin.price === value) {
      // If the same skin is selected, reset the selection
      handleClearSkin();
      return;
    }
    setSelectedSkin(skin);
    setPlayAmount(calculateWager(value, 0.01));
    setResultType("selected");
  };

  const handleClearSkin = () => {
    if (gameInfo.rolling) return; // Prevent clearing skin while rolling
    setSelectedSkin(null);
    setResultType("empty");
  };

  const resetUpgraderWheel = () => {
    if (selectedSkin) {
      setResultType("selected");
    } else {
      setResultType("empty");
    }
  };

  const { mutate: placeBet, isPending: isPlacingBet } = useMutation({
    mutationFn: placeUpgraderBet,
    onSuccess(res) {
      if (res?.success && res.data) {
        handleResults(res.data, fastMode);
      }
    },
  });

  const handleResults = (
    betResult: UpgraderBetResponseInterface | null,
    fastAnimation: boolean,
  ) => {
    if (!betResult) {
      setResultType("empty");
      return;
    }

    setGameInfo({
      rolling: true,
      finished: false,
      winningGame: betResult.won,
      fastAnimation,
    });
  };

  const handlePlay = async () => {
    if (!selectedSkin || selectedSkin.price === null || playAmount <= 0) return;
    setResultType("selected");
    const isFastAnim = fastMode;
    const bet: UpgraderBet = {
      amount: playAmount,
      targetSkinId: selectedSkin.id,
      rollType,
      fastAnimation: isFastAnim,
    };

    placeBet(bet);
  };

  useEffect(() => {
    if (selectedSkin?.price) {
      const newMinBet = calculateWager(selectedSkin.price || 0, 0.01);
      const newMaxBet = calculateWager(selectedSkin.price || 0, 0.8);
      setMinMaxBet({
        min: Math.max(newMinBet, serverInfo?.minBet.UPGRADER || 0.01),
        max: Math.min(newMaxBet, serverInfo?.maxBet.UPGRADER || 5000),
      });
    }
  }, [
    selectedSkin,
    odds,
    serverInfo?.minBet.UPGRADER,
    serverInfo?.maxBet.UPGRADER,
  ]);

  return (
    <>
      <div className="main-padding relative z-10 flex size-full items-center justify-center px-2">
        <div className="relative flex w-full flex-col gap-4">
          <GameHeader game={GameType.UPGRADER} />
          <div className="grid w-full 2xl:mb-12 2xl:mt-8 2xl:grid-cols-3">
            <div className="order-1 2xl:order-2">
              <UpgraderWheel
                odds={odds}
                rollType={rollType}
                gameInfo={gameInfo}
                resultType={resultType}
                skinValue={selectedSkin?.price}
                resetUpgraderWheel={resetUpgraderWheel}
                onSpinEnd={handleSpinEnd}
              />
            </div>

            <div className="order-2 2xl:order-1">
              <UpgraderInput
                amount={playAmount}
                setAmount={setPlayAmount}
                minBet={minMaxBet.min}
                maxBet={minMaxBet.max}
                disabled={disabled}
                rollType={rollType}
                setRollType={setRollType}
                odds={odds}
                skinValue={selectedSkin?.price}
                handlePlay={handlePlay}
                setOdds={handleSetOdds}
                fastMode={fastMode}
                inputDisabled={inputDisabled || isPlacingBet}
                setFastMode={setFastMode}
              />
            </div>

            <div className="order-3 h-4 2xl:hidden"></div>

            <div className="order-4 h-full 2xl:order-3">
              <UpgraderResult
                type={resultType}
                selectedSkin={selectedSkin}
                clearSkin={handleClearSkin}
                playMultiplier={playMultiplier}
              />
            </div>
          </div>
          <UpgraderItemsList
            initialData={initialData?.data || []}
            handleSelectSkin={handleSelectSkin}
            currentPlayAmount={playAmount}
          />
        </div>
      </div>
    </>
  );
}
