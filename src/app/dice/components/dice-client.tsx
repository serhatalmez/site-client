import { useMutation } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import GameHeader from "@/components/game-header";
import { useAppStore } from "@/features/app/store";
import { placeDiceBet } from "@/features/dice/domains";
import type {
  DiceBetResult,
  DiceGameData,
  GameState,
  RollType,
} from "@/features/dice/types";
import { GameType } from "@/features/site/types";
import { trackBet } from "@/utils/google";

import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { soundManager } from "@/features/sound/sound-manager";
import { DiceBetContainer } from "./dice-bet-container";
import DiceGame from "./dice-game";

const DiceClient = () => {
  const timeoutIdsRef = useRef<NodeJS.Timeout[]>([]);
  const [gameData, setGameData] = useState<DiceGameData>({
    amount: 0,
    percentage: 50,
    multiplier: 2,
    rollType: "over" as RollType,
    gameState: "idle" as GameState,
    showDice: false,
    result: null,
  });

  const { serverInfo, houseEdge, me } = useAppStore(
    useShallow((state) => ({
      serverInfo: state.serverInfo,
      me: state.me,
      houseEdge: state.houseEdge,
    })),
  );

  useEffect(() => {
    if (gameData.percentage) {
      setGameData((prev) => ({
        ...prev,
        multiplier: 99 / gameData.percentage,
        result: null,
        showDice: false,
      }));
    }
  }, [gameData.percentage]);

  const inputDisabled = useMemo(() => {
    return !me || !serverInfo || gameData.gameState !== "idle";
  }, [me, serverInfo, gameData.gameState]);

  const { mutate: placeBet, isPending: isPlaceBetLoading } = useMutation({
    mutationFn: placeDiceBet,
    onSuccess(res) {
      if (res?.success && res.data) {
        // onPlaceBet(res.data);

        trackBet(
          res.data.transactionId,
          houseEdge.DICE,
          GameType.DICE,
          res.data.amount,
        );
      }
    },
  });

  const handlePlaceBet = () => {
    soundManager.play(SOUND_KEYS.DICE_PLACE_BET);
    if (!me || !serverInfo) return;
    if (gameData.amount <= 0) return;
    // dummy dice logic 0-100
    const rng = (Math.random() * 1000) / 10;
    let win = false;
    if (gameData.rollType === "over") {
      win = rng > 100 - gameData.percentage;
    } else {
      win = rng < gameData.percentage;
    }
    if (timeoutIdsRef.current.length > 0) {
      timeoutIdsRef.current.forEach((id) => clearTimeout(id));
      timeoutIdsRef.current = [];
    }
    setGameData((prev) => ({ ...prev, gameState: "rolling", showDice: true }));
    const betData = {
      amount: gameData.amount,
      rollType: gameData.rollType,
      percentage: gameData.percentage,
      win,
      rng,
    } as DiceBetResult;
    handleBetResult(betData);
    setTimeout(() => {
      soundManager.play(SOUND_KEYS.DICE_ROLL_TICK);
    }, 500);
  };

  const handleBetResult = (betResult: DiceBetResult) => {
    setTimeout(() => {
      setGameData((prev) => ({
        ...prev,
        gameState: "result",
        result: betResult,
      }));
    }, 500);
    setTimeout(() => {
      if (betResult.win) {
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
  };

  return (
    <div className="relative flex w-full flex-col gap-3 transition-all">
      <GameHeader game={GameType.DICE} />

      <div className="flex h-[500px] w-full overflow-hidden rounded-xl max-md:flex-col-reverse md:bg-dark-2">
        <DiceBetContainer
          placeBet={handlePlaceBet}
          isPlaceBetLoading={isPlaceBetLoading}
          inputDisabled={inputDisabled}
          localBetAmount={gameData.amount}
          setLocalBetAmount={(amount) =>
            setGameData((prev) => ({ ...prev, amount: amount }))
          }
          percentage={gameData.percentage}
          multiplier={gameData.multiplier}
        />
        <DiceGame
          percentage={gameData.percentage}
          setPercentage={(percentage) =>
            setGameData((prev) => ({ ...prev, percentage }))
          }
          multiplier={gameData.multiplier}
          setMultiplier={(multiplier) =>
            setGameData((prev) => ({ ...prev, multiplier }))
          }
          roll={gameData.rollType}
          setRoll={(rollType) => setGameData((prev) => ({ ...prev, rollType }))}
          gameData={gameData}
        />
      </div>
    </div>
  );
};

export default DiceClient;
