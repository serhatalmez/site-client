"use client";

import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { SOUND_KEYS } from "@/constants/sounds";
import { useAppStore } from "@/features/app/store";
import { soundManager } from "@/features/sound/sound-manager";
import { getUpgraderSkins, placeUpgraderBet } from "@/features/upgrader/domain";
import type {
  RollType,
  UpgraderBet,
  UpgraderBetResponseInterface,
  UpgraderGameInfo,
  UpgraderResultType,
  UpgraderSkinInterface,
} from "@/features/upgrader/types";

import UpgraderHeader from "./components/upgrader-header";
import UpgraderInput from "./components/upgrader-input";
import UpgraderItemsList from "./game/upgrader-items-list";
import UpgraderResult from "./game/upgrader-result";
import UpgraderWheel from "./game/upgrader-wheel";

export default function Upgrader() {
  const [playAmount, setPlayAmount] = useState(0);
  const [playMultiplier, setPlayMultiplier] = useState(1);
  const [rollType, setRollType] = useState<RollType>("OVER");
  const [selectedSkin, setSelectedSkin] =
    useState<UpgraderSkinInterface | null>(null);
  const [skinValue, setSkinValue] = useState<number | null>(null);
  const [resultType, setResultType] = useState<UpgraderResultType>("empty");
  const [initialData, setInitialData] = useState<UpgraderSkinInterface[]>([]);
  const [odds, setOdds] = useState(0);
  const [gameInfo, setGameInfo] = useState<UpgraderGameInfo>({
    rolling: false,
    finished: false,
    winningGame: false,
    fastAnimation: false,
  });
  const [pendingResult, setPendingResult] =
    useState<UpgraderBetResponseInterface | null>(null);
  const [disabled, setDisabled] = useState(false);
  const [inputDisabled, setInputDisabled] = useState(false);
  const [fastMode, setFastMode] = useState(false);
  const [minBet, setMinBet] = useState(0.01);
  const [maxBet, setMaxBet] = useState(1000);
  const [tempValue, setTempValue] = useState(0);
  const { serverInfo } = useAppStore(
    useShallow((state) => ({
      serverInfo: state.serverInfo,
    })),
  );

  useEffect(() => {
    const fetchData = async () => {
      const data = await getUpgraderSkins();
      if (data.success) {
        setInitialData(data.data || []);
      }
    };
    fetchData();
  }, []);

  const roundToPrecision = (num: number, precision: number) => {
    if (typeof num === "string") {
      num = parseFloat(num);
    }

    const factor = Math.pow(10, precision);
    return Math.floor(num * factor) / factor;
  };

  const calculateOdds = (price: number, wager: number) => {
    const multiplier = roundToPrecision(price / wager, 4);
    const chance = roundToPrecision(1 / multiplier, 4);
    const chanceWithHouseEdge = roundToPrecision(
      chance * (1 - (price > 15_000 ? 0.13 : 0.1)),
      4,
    );

    return chanceWithHouseEdge;
  };

  const calculateWager = (price: number, desiredOdds: number) => {
    const chance = roundToPrecision(
      desiredOdds / (price > 15_000 ? 0.87 : 0.9),
      4,
    );
    const multiplier = roundToPrecision(1 / chance, 4);
    const wager = roundToPrecision(price / multiplier, 2);

    const maxAdjustment = Math.max(price * 0.01, 1);
    const stepSize = Math.max(price * 0.0001, 0.001);

    for (
      let adjustment = 0;
      adjustment <= maxAdjustment;
      adjustment += stepSize
    ) {
      const testWager = roundToPrecision(wager + adjustment, 2);
      const testOdds = calculateOdds(price, testWager);

      if (testOdds >= desiredOdds) {
        return testWager;
      }
    }

    return roundToPrecision(wager, 2);
  };

  useEffect(() => {
    if (gameInfo.rolling) {
      setDisabled(true);
      setInputDisabled(true);
    }
    if (gameInfo.finished) {
      setDisabled(false);
      setInputDisabled(false);
    }

    if (!selectedSkin) {
      setSkinValue(null);
      setOdds(0);
      setPlayAmount(0);
      setDisabled(true);
      return;
    }
  }, [gameInfo, selectedSkin, skinValue]);

  useEffect(() => {
    if (skinValue) {
      setOdds(calculateOdds(skinValue, playAmount));
      setPlayMultiplier(
        skinValue ? parseFloat((skinValue / playAmount).toFixed(2)) : 1,
      );
      setResultType("selected");
    } else {
      setOdds(0);
    }
  }, [playAmount, skinValue]);

  const handleSetOdds = (newOdds: number) => {
    if (newOdds < 0 || newOdds > 100) return; // Validate odds
    let newAmount = calculateWager(skinValue || 0, newOdds);

    newAmount = Math.min(newAmount, maxBet);
    newAmount = Math.max(newAmount, minBet);
    setPlayAmount(newAmount);
  };

  const handleResults = (
    betResult: UpgraderBetResponseInterface | null,
    fastAnimation: boolean,
  ) => {
    if (!betResult) {
      setResultType("empty");
      return;
    }

    setPendingResult(betResult);
    setGameInfo({
      rolling: true,
      finished: false,
      winningGame: betResult.won,
      fastAnimation,
    });
  };

  const handleSpinEnd = () => {
    if (!pendingResult) return;
    setGameInfo((prev) => ({
      rolling: false,
      finished: true,
      winningGame: pendingResult.won,
      fastAnimation: prev.fastAnimation,
    }));
    setResultType(pendingResult.won ? "success" : "fail");
    if (pendingResult.won) {
      soundManager.play(SOUND_KEYS.UPGRADER_SPARKLE);
    }
    setDisabled(false);
    setInputDisabled(false);
    setPendingResult(null);
  };

  const handleSelectSkin = (skin: UpgraderSkinInterface, value: number) => {
    if (gameInfo.rolling) return; // Prevent selecting skin while rolling
    if (!skin || value <= 0) {
      setSelectedSkin(null);
      setSkinValue(null);
      setOdds(0);
      setResultType("empty");
      return;
    }
    if (selectedSkin?.id === skin.id && skinValue === value) {
      // If the same skin is selected, reset the selection
      handleClearSkin();
      return;
    }
    setSelectedSkin(skin);
    setSkinValue(value);
    setPlayAmount(calculateWager(value, 0.01));
    setResultType("selected");
    setDisabled(false);
  };

  const handleClearSkin = () => {
    if (gameInfo.rolling) return; // Prevent clearing skin while rolling
    setSelectedSkin(null);
    setSkinValue(null);
    setOdds(0);
    setResultType("empty");
  };

  const resetUpgraderWheel = () => {
    if (selectedSkin) {
      setResultType("selected");
    } else {
      setResultType("empty");
    }
  };

  const handlePlay = async () => {
    if (!selectedSkin || skinValue === null || playAmount <= 0) return;
    setResultType("selected");
    const isFastAnim = fastMode;
    const bet: UpgraderBet = {
      amount: playAmount,
      targetSkinId: selectedSkin.id,
      rollType,
      fastAnimation: isFastAnim,
    };
    setDisabled(true);
    setInputDisabled(true);

    try {
      const response = await placeUpgraderBet(bet);
      if (response.success) {
        handleResults(response.data, isFastAnim);
      } else {
        setDisabled(false);
        setInputDisabled(false);
      }
    } catch {
      setDisabled(false);
      setInputDisabled(false);
    }

    // DEBUG: Simulate a bet result for testing purposes
    // Please dont delete this part until the feature is fully tested
    // Uncomment the following lines to simulate a bet result
    // handleResults({
    //   id: 1,
    //   won: Math.random() > 0.5, // Simulate a win/loss for testing
    //   rolled: Math.random() * 100, // Simulate a rolled value
    //   multiplier: playMultiplier,
    //   targetPrice: skinValue,
    //   targetSkinId: selectedSkin.id,
    //   roll: rollType,
    //   amount: playAmount,
    // } as UpgraderBetResponseInterface, fastMode);
    // setDisabled(false);
  };

  useEffect(() => {
    if (skinValue) {
      const newMinBet = calculateWager(skinValue || 0, 0.01);
      const newMaxBet = calculateWager(skinValue || 0, 0.8);
      setMinBet(Math.max(newMinBet, serverInfo?.minBet.UPGRADER || 0.01));
      setMaxBet(Math.min(newMaxBet, serverInfo?.maxBet.UPGRADER || 5000));
    }
  }, [skinValue, odds]);

  useEffect(() => {
    setTempValue(playAmount);
  }, [playAmount]);

  return (
    <>
      <div className="main-padding relative z-10 flex size-full items-center justify-center px-2">
        <div className="relative flex w-full flex-col gap-4">
          <UpgraderHeader />
          <div className="flex size-full items-center gap-6 max-md:flex-col-reverse max-md:gap-2 md:flex-col-reverse xl:flex-row">
            <UpgraderInput
              amount={playAmount}
              setAmount={setPlayAmount}
              minBet={minBet}
              maxBet={maxBet}
              disabled={disabled}
              multiplier={playMultiplier}
              rollType={rollType}
              setRollType={setRollType}
              odds={odds}
              skinValue={skinValue}
              handlePlay={handlePlay}
              setOdds={handleSetOdds}
              fastMode={fastMode}
              inputDisabled={inputDisabled}
              setFastMode={setFastMode}
              tempValue={tempValue}
              setTempValue={setTempValue}
            />
            <div className="flex items-center gap-6 max-md:flex-col-reverse max-md:gap-2">
              <UpgraderWheel
                odds={odds}
                rollType={rollType}
                gameInfo={gameInfo}
                resultType={resultType}
                skinValue={skinValue}
                resetUpgraderWheel={resetUpgraderWheel}
                onSpinEnd={handleSpinEnd}
              />
              <UpgraderResult
                type={resultType}
                selectedSkin={selectedSkin}
                skinValue={skinValue}
                clearSkin={handleClearSkin}
              />
            </div>
          </div>
          <UpgraderItemsList
            initialData={initialData}
            handleSelectSkin={handleSelectSkin}
            currentPlayAmount={playAmount}
          />
        </div>
      </div>
    </>
  );
}
