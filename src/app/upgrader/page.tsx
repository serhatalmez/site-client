"use client";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import { SPIN_DURATION } from "@/features/upgrader/constants";
import { getUpgraderSkins, placeUpgraderBet } from "@/features/upgrader/domain";
import type {
  RollType,
  UpgraderBet,
  UpgraderBetResponseInterface,
  UpgraderGameInfo,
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
  const [resultType, setResultType] = useState<
    "selected" | "success" | "fail" | "empty"
  >("empty");
  const [initialData, setInitialData] = useState<UpgraderSkinInterface[]>([]);
  const [odds, setOdds] = useState(25.5);
  const [gameInfo, setGameInfo] = useState<UpgraderGameInfo>({
    rolling: false,
    finished: false,
    winningGame: undefined,
  });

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

  const calculateOddsFromPlayAmount = (skinValue: number | null) => {
    if (!skinValue || skinValue <= 0) return 0; //
    const odds = Math.max(0, Math.min(100, (playAmount / skinValue) * 100));
    setPlayMultiplier(skinValue / playAmount || 1); // Update multiplier based on skin value and play amount
    return parseFloat(odds.toFixed(2));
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
    setResultType("selected");
  };

  const handleMultiplierChange = async (multiplier: number) => {
    if (multiplier <= 0) return;
    const newSkinValue = playAmount * multiplier;

    // Find the closest value in the skin list
    const skinsData = initialData;
    const closestSkin = skinsData.reduce((prev, curr) => {
      return Math.abs(curr.price - newSkinValue) <
        Math.abs(prev.price - newSkinValue)
        ? curr
        : prev;
    });
    setSelectedSkin(closestSkin);
    setSkinValue(closestSkin.price);
  };

  useEffect(() => {
    setOdds(calculateOddsFromPlayAmount(skinValue));
  }, [playAmount, skinValue]);

  const handleResults = (betResult: UpgraderBetResponseInterface | null) => {
    if (!betResult) {
      setResultType("empty");
      return;
    }

    setGameInfo({
      rolling: true,
      finished: false,
      winningGame: betResult.won,
      fastAnimation: false,
    });

    setTimeout(
      () => {
        setGameInfo({
          rolling: false,
          finished: true,
          winningGame: betResult.won,
          fastAnimation: false,
        });
        setResultType(betResult.won ? "success" : "fail");
      },
      (SPIN_DURATION || 5000) - 500,
    );
  };

  const handlePlay = async () => {
    if (!selectedSkin || skinValue === null || playAmount <= 0) return;
    setResultType("selected");
    const bet: UpgraderBet = {
      amount: playAmount,
      targetSkinId: selectedSkin.id,
      rollType,
      fastAnimation: false,
    };
    const response = await placeUpgraderBet(bet);
    if (response.success) {
      handleResults(response.data);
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
    // } as UpgraderBetResponseInterface);
  };

  return (
    <>
      <div className="sm:main-padding relative z-10 flex size-full items-center justify-center px-2">
        <div className="relative flex w-full max-w-[1000px] flex-col gap-4 xl:max-w-[1200px]">
          <UpgraderHeader />
          <div className="flex size-full items-center gap-8 max-md:flex-col-reverse max-md:gap-2 md:flex-col-reverse lg:flex-row">
            <UpgraderInput
              amount={playAmount}
              setAmount={setPlayAmount}
              minBet={serverInfo?.minBet.UPGRADER || 0.01}
              maxBet={serverInfo?.maxBet.UPGRADER || 1000}
              disabled={false}
              multiplier={playMultiplier}
              setMultiplier={handleMultiplierChange}
              rollType={rollType}
              setRollType={setRollType}
              odds={odds}
              skinValue={skinValue}
              handlePlay={handlePlay}
            />
            <div className="flex items-center gap-2 max-md:flex-col-reverse max-md:gap-2">
              <UpgraderWheel
                odds={odds}
                rollType={rollType}
                gameInfo={gameInfo}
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
