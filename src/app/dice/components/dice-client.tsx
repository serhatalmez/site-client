import { useMutation } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import GameHeader from "@/components/game-header";
import { useAppStore } from "@/features/app/store";
import { DiceAutobetDefaultSettings } from "@/features/dice/const";
import { placeDiceBet } from "@/features/dice/domains";
import type {
  DiceAutobetSettings,
  DiceBetInterface,
  DiceBetResult,
  DiceGameData,
  GameState,
  RollType,
} from "@/features/dice/types";
import { GameType } from "@/features/site/types";
import { trackBet } from "@/utils/google";

import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { soundManager } from "@/features/sound/sound-manager";
import { roundToPrecision } from "@/utils/round-to-precision";
import { DiceBetContainer } from "./dice-bet-container";
import DiceGame from "./dice-game";

const DiceClient = () => {
  const timeoutIdsRef = useRef<NodeJS.Timeout[]>([]);
  const autoBetStateRef = useRef({
    isRunning: false,
    originalBetAmount: 0,
  });
  const MAX_TICKET = 10000;
  const [gameData, setGameData] = useState<DiceGameData>({
    amount: 0,
    percentage: 50,
    multiplier: 2,
    rollType: "OVER" as RollType,
    gameState: "idle" as GameState,
    showDice: false,
    result: null,
    fastAnimation: false,
    previousResults: [],
  });

  const [autoBetSettings, setAutoBetSettings] = useState<DiceAutobetSettings>(
    DiceAutobetDefaultSettings,
  );
  const [isAutoBetting, setIsAutoBetting] = useState(false);

  const { serverInfo, houseEdge, me } = useAppStore(
    useShallow((state) => ({
      serverInfo: state.serverInfo,
      me: state.me,
      houseEdge: state.houseEdge,
    })),
  );

  const getMultiplier = (
    sliderValue: number,
    isOverMode: boolean,
    houseEdge = 0.05,
  ) => {
    const winChance = isOverMode ? 100 - sliderValue : sliderValue;

    if (winChance <= 0) return 0;

    const multiplier = (100 * (1 - houseEdge)) / winChance;

    return roundToPrecision(multiplier);
  };

  const multiplier = useMemo(() => {
    return getMultiplier(
      gameData.percentage,
      gameData.rollType === "OVER",
      houseEdge.DICE,
    );
  }, [gameData.percentage, gameData.rollType, houseEdge.DICE]);

  useEffect(() => {
    if (gameData.percentage) {
      setGameData((prev) => ({
        ...prev,
        result: null,
        showDice: false,
      }));
    }
  }, [gameData.percentage]);

  const inputDisabled = useMemo(() => {
    return !me || !serverInfo || gameData.gameState !== "idle" || isAutoBetting;
  }, [me, serverInfo, gameData.gameState, isAutoBetting]);

  const stopAutobet = useCallback(() => {
    autoBetStateRef.current.isRunning = false;
    setIsAutoBetting(false);
    setGameData((prev) => ({
      ...prev,
      fastAnimation: false,
    }));
  }, []);

  const handleAutoBetResult = useCallback(
    (betResult: DiceBetResult, currentAmount: number) => {
      const { isRunning, originalBetAmount } = autoBetStateRef.current;

      if (!isRunning) return;

      let nextBetAmount = currentAmount;

      if (betResult.won) {
        if (autoBetSettings.onWin.action === "reset") {
          nextBetAmount = originalBetAmount;
        } else if (autoBetSettings.onWin.action === "increase") {
          nextBetAmount =
            currentAmount * (1 + autoBetSettings.onWin.increaseBy / 100);
        }
        if (autoBetSettings.stopOnWin) {
          stopAutobet();
          return;
        }
      } else {
        if (autoBetSettings.onLoss.action === "reset") {
          nextBetAmount = originalBetAmount;
        } else if (autoBetSettings.onLoss.action === "increase") {
          nextBetAmount =
            currentAmount * (1 + autoBetSettings.onLoss.increaseBy / 100);
        }
        if (autoBetSettings.stopOnLoss) {
          stopAutobet();
          return;
        }
      }

      setGameData((prev) => ({
        ...prev,
        amount: nextBetAmount,
      }));

      // Place next bet immediately without any delay
      setTimeout(() => {
        if (autoBetStateRef.current.isRunning) {
          handlePlaceBet();
        }
      }, 200);
    },
    [autoBetSettings, stopAutobet],
  );

  const { mutate: placeBet, isPending: isPlaceBetLoading } = useMutation({
    mutationFn: placeDiceBet,
    onSuccess(res) {
      if (res?.success && res.data) {
        setGameData((prev) => ({
          ...prev,
          gameState: "rolling",
          showDice: true,
        }));

        if (!isAutoBetting) {
          setTimeout(() => {
            soundManager.play(SOUND_KEYS.DICE_ROLL_TICK);
          }, 500);
        }

        const data = {
          ...res.data,
          rolled: Number((res.data.rolled / 100).toFixed(2)),
        };
        console.log("Processed Bet Result:", data);
        handleBetResult(data);
        trackBet(
          res.data.transactionId,
          houseEdge.DICE,
          GameType.DICE,
          res.data.amount,
        );
      }
    },
  });

  const handlePlaceBet = useCallback(() => {
    if (!isAutoBetting) {
      soundManager.play(SOUND_KEYS.DICE_PLACE_BET);
    }
    if (!me || !serverInfo) return;
    if (gameData.amount <= 0) return;
    const betData = {
      amount: gameData.amount,
      multiplier: multiplier,
      rollType: gameData.rollType,
      fastAnimation: isAutoBetting ? true : gameData.fastAnimation,
    } as DiceBetInterface;
    placeBet(betData);
  }, [me, serverInfo, gameData, multiplier, isAutoBetting, placeBet]);

  const handleStartAutobet = useCallback(() => {
    if (!me || !serverInfo) return;
    if (gameData.amount <= 0) return;

    autoBetStateRef.current = {
      isRunning: true,
      originalBetAmount: gameData.amount,
    };

    setIsAutoBetting(true);
    setGameData((prev) => ({
      ...prev,
      fastAnimation: true,
    }));

    handlePlaceBet();
  }, [me, serverInfo, gameData.amount, handlePlaceBet]);

  const handleBetResult = useCallback(
    (betResult: DiceBetResult) => {
      setGameData((prev) => ({
        ...prev,
        previousResults: [...prev.previousResults, betResult],
      }));

      if (isAutoBetting) {
        setGameData((prev) => ({
          ...prev,
          gameState: "result",
          result: betResult,
        }));

        setGameData((prev) => ({
          ...prev,
          gameState: "idle",
        }));

        handleAutoBetResult(betResult, gameData.amount);
      } else {
        setTimeout(() => {
          setGameData((prev) => ({
            ...prev,
            gameState: "result",
            result: betResult,
          }));
        }, 500);

        setTimeout(() => {
          if (betResult.won) {
            soundManager.play(SOUND_KEYS.DICE_WIN);
          }
        }, 750);

        setTimeout(() => {
          setGameData((prev) => ({
            ...prev,
            gameState: "idle",
          }));
        }, 1000);

        const timeoutId = setTimeout(() => {
          setGameData((prev) => ({
            ...prev,
            showDice: false,
          }));
        }, 3000);
        timeoutIdsRef.current.push(timeoutId);
      }
    },
    [isAutoBetting, gameData.amount, handleAutoBetResult],
  );

  const getWinChance = (multiplier: number, houseEdge = 0.05) => {
    return ((1 - houseEdge) / multiplier) * 100;
  };

  const handleSetMultiplier = (value: number) => {
    const winChance = getWinChance(value, houseEdge.DICE);
    const isOverMode = gameData.rollType === "OVER";
    const percentage = isOverMode
      ? roundToPrecision(100 - winChance)
      : roundToPrecision(winChance);
    setGameData((prev) => ({
      ...prev,
      percentage,
    }));
  };

  return (
    <div className="relative flex w-full flex-col gap-4 transition-all">
      <GameHeader game={GameType.DICE} />

      <div className="flex h-[500px] w-full overflow-hidden rounded-xl max-md:flex-col-reverse bg-dark-1">
        <DiceBetContainer
          placeBet={handleStartAutobet}
          placeManualBet={handlePlaceBet}
          isPlaceBetLoading={isPlaceBetLoading}
          inputDisabled={inputDisabled}
          localBetAmount={gameData.amount}
          setLocalBetAmount={(amount) =>
            setGameData((prev) => ({ ...prev, amount: amount }))
          }
          percentage={gameData.percentage}
          multiplier={multiplier}
          autoBetSettings={autoBetSettings}
          setAutoBetSettings={setAutoBetSettings}
          isAutoBetting={isAutoBetting}
          stopAutobet={stopAutobet}
        />
        <DiceGame
          percentage={gameData.percentage}
          setPercentage={(percentage) =>
            setGameData((prev) => ({ ...prev, percentage }))
          }
          multiplier={multiplier}
          previousResults={gameData.previousResults}
          setMultiplier={handleSetMultiplier}
          roll={gameData.rollType}
          setRoll={(rollType) => setGameData((prev) => ({ ...prev, rollType }))}
          gameData={gameData}
        />
      </div>
    </div>
  );
};

export default DiceClient;
