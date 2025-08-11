"use client";

import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { SOUND_KEYS } from "@/constants/sounds";
import { useAppStore } from "@/features/app/store";
import { soundManager } from "@/features/sound/sound-manager";
import {
  FAST_SPIN_DURATION,
  SPIN_DURATION,
} from "@/features/upgrader/constants";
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
  const [odds, setOdds] = useState(25.5);
  const [gameInfo, setGameInfo] = useState<UpgraderGameInfo>({
    rolling: false,
    finished: false,
    winningGame: false,
    fastAnimation: false,
  });
  const [disabled, setDisabled] = useState(false);
  const [fastMode, setFastMode] = useState(false);
  const [minBet, setMinBet] = useState(0.01);
  const [maxBet, setMaxBet] = useState(1000);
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

  const calculatePlayAmountFromOdds = (
    skinValue: number,
    desiredOddsPercent: number,
  ) => {
    if (!skinValue || skinValue <= 0 || desiredOddsPercent <= 0) return 0;

    const chance = roundToPrecision(desiredOddsPercent / (1 - 0.1), 4); // Reverse the 10% house edge
    const multiplier = roundToPrecision(1 / chance, 4);
    const playAmount = roundToPrecision(skinValue / multiplier, 4);

    return playAmount;
  };

  const calculateOddsFromPlayAmount = (skinValue: number | null) => {
    if (!skinValue || skinValue <= 0) return 0; //

    const multiplier = roundToPrecision(skinValue / playAmount, 4);
    const chance = roundToPrecision(1 / multiplier, 4);
    const chanceWithHouseEdge = roundToPrecision(chance * (1 - 0.1) * 100, 4); // 10% house edge

    return chanceWithHouseEdge;
  };

  const handleSelectSkin = (skin: UpgraderSkinInterface, value: number) => {
    if (!skin || value <= 0) {
      setSelectedSkin(null);
      setSkinValue(null);
      setOdds(0);
      setResultType("empty");
      return;
    }
    if (selectedSkin?.id === skin.id && skinValue === value) {
      // If the same skin is selected, reset the selection
      setSelectedSkin(null);
      setSkinValue(null);
      setOdds(0);
      setResultType("empty");
      return;
    }
    setSelectedSkin(skin);
    setSkinValue(value);
    setPlayAmount(
      roundToPrecision(calculatePlayAmountFromOdds(value, 0.01), 4),
    );
    setResultType("selected");
    setDisabled(false);
  };

  const handleMultiplierChange = async (multiplier: number) => {
    if (multiplier <= 0) return;
    if (multiplier > 100) {
      multiplier = 100; // Cap the multiplier at 100
    }
    setPlayMultiplier(multiplier);
    const newPlayAmount = parseFloat(
      (skinValue ? (skinValue * 1.1) / multiplier : 0).toFixed(2),
    );

    // it cant be less than serverInfo.minBet.UPGRADER and more than serverInfo.maxBet.UPGRADER

    const minBet = serverInfo?.minBet.UPGRADER || 0.01;
    const maxBet = serverInfo?.maxBet.UPGRADER || 1000;

    if (newPlayAmount < minBet) {
      setPlayAmount(minBet);
    } else if (newPlayAmount > maxBet) {
      setPlayAmount(maxBet);
    } else {
      setPlayAmount(newPlayAmount);
    }
  };

  const roundToPrecision = (num: number | string, precision = 2) => {
    if (typeof num === "string") {
      num = parseFloat(num);
    }

    const factor = Math.pow(10, precision);
    return Math.floor(num * factor) / factor;
  };

  useEffect(() => {
    if (gameInfo.rolling) {
      setDisabled(true);
    }
    if (gameInfo.finished) {
      setDisabled(false);
    }

    if (!selectedSkin) {
      setSkinValue(null);
      setOdds(0);
      setDisabled(true);
      return;
    }
  }, [gameInfo, selectedSkin, skinValue]);

  useEffect(() => {
    if (skinValue) {
      setOdds(calculateOddsFromPlayAmount(skinValue));
      setPlayMultiplier(
        skinValue ? parseFloat((skinValue / playAmount).toFixed(2)) : 1,
      );
      setResultType("selected");
    }
  }, [playAmount, skinValue]);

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
      fastAnimation: fastAnimation,
    });

    setTimeout(
      () => {
        setGameInfo({
          rolling: false,
          finished: true,
          winningGame: betResult.won,
          fastAnimation: fastAnimation,
        });
        setResultType(betResult.won ? "success" : "fail");
        if (betResult.won) {
          soundManager.play(SOUND_KEYS.UPGRADER_SPARKLE);
        }
      },
      // 1000,
      (fastAnimation ? FAST_SPIN_DURATION - 400 : SPIN_DURATION - 400) || 8000,
    );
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

    try {
      const response = await placeUpgraderBet(bet);
      if (response.success) {
        handleResults(response.data, isFastAnim);
      } else {
        setDisabled(false);
      }
    } catch {
      setDisabled(false);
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
      const newMinBet = calculatePlayAmountFromOdds(skinValue || 0, 0.01);
      const newMaxBet = calculatePlayAmountFromOdds(skinValue || 0, 0.8);
      setMinBet(newMinBet);
      setMaxBet(newMaxBet);
    }
  }, [skinValue, odds]);

  const handleSetOdds = (newOdds: number) => {
    if (newOdds < 0 || newOdds > 100) return; // Validate odds
    let newAmount = calculatePlayAmountFromOdds(skinValue || 0, newOdds / 100);

    newAmount = Math.min(newAmount, maxBet);
    newAmount = Math.max(newAmount, minBet);
    setPlayAmount(newAmount);
  };

  return (
    <>
      <div className="sm:main-padding relative z-10 flex size-full items-center justify-center px-2">
        <div className="relative flex w-full max-w-[1000px] flex-col gap-4 xl:max-w-[1200px]">
          <UpgraderHeader fastMode={fastMode} setFastMode={setFastMode} />
          <div className="flex size-full items-center gap-6 max-md:flex-col-reverse max-md:gap-2 md:flex-col-reverse lg:flex-row">
            <UpgraderInput
              amount={playAmount}
              setAmount={setPlayAmount}
              minBet={minBet}
              maxBet={maxBet}
              disabled={disabled}
              multiplier={playMultiplier}
              setMultiplier={handleMultiplierChange}
              rollType={rollType}
              setRollType={setRollType}
              odds={odds}
              skinValue={skinValue}
              handlePlay={handlePlay}
              setOdds={handleSetOdds}
            />
            <div className="flex items-center gap-6 max-md:flex-col-reverse max-md:gap-2">
              <UpgraderWheel
                odds={odds}
                rollType={rollType}
                gameInfo={gameInfo}
                resultType={resultType}
                skinValue={skinValue}
              />
              <UpgraderResult
                type={resultType}
                selectedSkin={selectedSkin}
                skinValue={skinValue}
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
