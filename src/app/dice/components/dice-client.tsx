import { useMutation } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useShallow } from "zustand/react/shallow";

import GameHeader from "@/components/game-header";
import { useAppStore } from "@/features/app/store";
import { DiceAutobetDefaultSettings } from "@/features/dice/const";
import { fetchDiceHistory, placeDiceBet } from "@/features/dice/domains";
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
    currentBetAmount: 0,
  });
  const houseEdge = {
    DICE: 0.05,
  };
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

  const { serverInfo, me } = useAppStore(
    useShallow((state) => ({
      serverInfo: state.serverInfo,
      me: state.me,
    })),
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

  const populatePreviousResults = useCallback(() => {
    const retrieveHistory = async () => {
      try {
        const history = await fetchDiceHistory();
        if (!history.success || !history.data) return;
        if (history.data.length === 0) return;
        const formattedHistory = history.data.reverse().map((result) => ({
          ...result,
          rolled: Number((result.rolled / 100).toFixed(2)),
        }));
        setGameData((prev) => ({
          ...prev,
          previousResults: formattedHistory,
        }));
      } catch (error) {
        console.error("Failed to fetch dice history:", error);
      }
    };

    retrieveHistory();
  }, []);

  useEffect(() => {
    populatePreviousResults();
  }, [populatePreviousResults]);

  const getMultiplier = (sliderValue: number, houseEdge = 0.05) => {
    const winChance = sliderValue;

    if (winChance <= 0) return 0;

    const multiplier = (100 * (1 - houseEdge)) / winChance;

    return roundToPrecision(multiplier);
  };

  const getMultiplierWithoutHouseEdge = (sliderValue: number) => {
    const winChance = sliderValue;

    if (winChance <= 0) return 0;

    const multiplier = 100 / winChance;

    return roundToPrecision(multiplier);
  };

  useEffect(() => {
    if (gameData.percentage) {
      setGameData((prev) => ({
        ...prev,
        result: null,
        showDice: false,
      }));
    }
  }, [gameData.percentage]);

  const displayMultiplier = useMemo(() => {
    return getMultiplier(gameData.percentage, houseEdge.DICE);
  }, [gameData.percentage, gameData.rollType, houseEdge.DICE]);

  const backendMultiplier = useMemo(() => {
    return getMultiplierWithoutHouseEdge(gameData.percentage);
  }, [gameData.percentage, gameData.rollType]);

  const inputDisabled = useMemo(() => {
    return (
      !me ||
      !serverInfo ||
      gameData.gameState !== "idle" ||
      isAutoBetting ||
      isPlaceBetLoading
    );
  }, [me, serverInfo, gameData.gameState, isAutoBetting, isPlaceBetLoading]);

  const stopAutobet = useCallback(() => {
    autoBetStateRef.current.isRunning = false;
    setIsAutoBetting(false);
    setGameData((prev) => ({
      ...prev,
      fastAnimation: false,
    }));
  }, []);

  const handleAutoBetResult = useCallback(
    (betResult: DiceBetResult) => {
      const { isRunning, originalBetAmount, currentBetAmount } =
        autoBetStateRef.current;

      if (!isRunning) return;

      let nextBetAmount = currentBetAmount;

      if (betResult.won) {
        soundManager.play(SOUND_KEYS.DICE_WIN);
        if (autoBetSettings.onWin.action === "reset") {
          nextBetAmount = originalBetAmount;
        } else if (
          autoBetSettings.onWin.action === "increase" &&
          autoBetSettings.onWin.increaseBy > 0
        ) {
          nextBetAmount = Number(
            (
              currentBetAmount *
              (1 + autoBetSettings.onWin.increaseBy / 100)
            ).toFixed(2),
          );
        }
        if (autoBetSettings.stopOnWin) {
          stopAutobet();
          return;
        }
      } else {
        if (autoBetSettings.onLoss.action === "reset") {
          nextBetAmount = originalBetAmount;
        } else if (
          autoBetSettings.onLoss.action === "increase" &&
          autoBetSettings.onLoss.increaseBy > 0
        ) {
          nextBetAmount = Number(
            (
              currentBetAmount *
              (1 + autoBetSettings.onLoss.increaseBy / 100)
            ).toFixed(2),
          );
        }
        if (autoBetSettings.stopOnLoss) {
          stopAutobet();
          return;
        }
      }

      const maxBet = serverInfo?.maxBet.DICE || 1000;
      if (nextBetAmount > maxBet) {
        toast.error("Max bet limit reached");
        stopAutobet();
        return;
      }

      autoBetStateRef.current.currentBetAmount = nextBetAmount;

      setGameData((prev) => ({
        ...prev,
        amount: nextBetAmount,
      }));

      setTimeout(() => {
        if (!autoBetStateRef.current.isRunning) return;
        if (!me || !serverInfo) return;

        placeBet({
          amount: nextBetAmount,
          multiplier: backendMultiplier,
          rollType: gameData.rollType,
          fastAnimation: true,
        } as DiceBetInterface);
      }, 350);
    },
    [
      autoBetSettings,
      stopAutobet,
      serverInfo,
      me,
      placeBet,
      backendMultiplier,
      gameData.rollType,
    ],
  );

  const handlePlaceBet = useCallback(
    (amountOverride?: number) => {
      const isAuto = autoBetStateRef.current.isRunning;

      if (!isAuto) {
        soundManager.play(SOUND_KEYS.DICE_PLACE_BET);
      }
      if (!me || !serverInfo) return;

      const finalAmount = amountOverride ?? gameData.amount;
      if (finalAmount <= 0) return;

      const betData = {
        amount: finalAmount,
        multiplier: backendMultiplier,
        rollType: gameData.rollType,
        fastAnimation: isAuto ? true : gameData.fastAnimation,
      } as DiceBetInterface;
      placeBet(betData);
    },
    [me, serverInfo, gameData, backendMultiplier, placeBet],
  );

  const handleStartAutobet = useCallback(() => {
    if (!me || !serverInfo) return;
    if (gameData.amount <= 0) return;

    autoBetStateRef.current = {
      isRunning: true,
      originalBetAmount: gameData.amount,
      currentBetAmount: gameData.amount,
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
      setTimeout(
        () => {
          setGameData((prev) => ({
            ...prev,
            previousResults: [...prev.previousResults, betResult],
          }));
        },
        isAutoBetting ? 0 : 750,
      );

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

        handleAutoBetResult(betResult);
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

        timeoutIdsRef.current.forEach((id) => clearTimeout(id));

        const timeoutId = setTimeout(() => {
          if (betResult.id !== gameData.result?.id) return;

          setGameData((prev) => ({
            ...prev,
            showDice: false,
          }));
        }, 3000);

        timeoutIdsRef.current.push(timeoutId);
      }
    },
    [isAutoBetting, handleAutoBetResult],
  );

  const getWinChance = (multiplier: number, houseEdge = 0.05) => {
    return ((1 - houseEdge) / multiplier) * 100;
  };

  const handleSetMultiplier = (value: number) => {
    // User inputs multiplier with houseEdge (display value)
    // We need to convert it back to percentage
    const winChance = getWinChance(value, houseEdge.DICE);
    const percentage = roundToPrecision(winChance);
    setGameData((prev) => ({
      ...prev,
      percentage,
    }));
  };

  return (
    <div className="relative flex w-full flex-col gap-4 transition-all">
      <GameHeader game={GameType.DICE} />

      <div className="flex md:h-[500px] w-full overflow-hidden rounded-xl max-md:flex-col-reverse bg-dark-1">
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
          multiplier={displayMultiplier}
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
          multiplier={displayMultiplier}
          previousResults={gameData.previousResults}
          setMultiplier={handleSetMultiplier}
          roll={gameData.rollType}
          disabled={inputDisabled}
          setRoll={(rollType) => setGameData((prev) => ({ ...prev, rollType }))}
          gameData={gameData}
        />
      </div>
    </div>
  );
};

export default DiceClient;
