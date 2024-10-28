"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

import { useSocketContext } from "@/contexts/SocketContext";

import { ICrashContextProps, ICrashRound } from "@/contexts/CrashContext/types";

import {
  ECrashStates,
  ICrashRoundResponse,
  ICrashBet,
  IRoundPreparation,
  ICrashSetMultiplier,
  ICrashCashOut,
} from "@/features/crash/types";

import { placeBet, cashOutBet } from "@/features/crash/domains";

const CrashContext = createContext<ICrashContextProps | null>(null);

const CrashContextProvider = ({ children }: { children: React.ReactNode }) => {
  const { socket } = useSocketContext();
  const [round, setRound] = useState<ICrashRound>({
    id: 0,
    state: ECrashStates.PREPARATION,
    result: null,
    currentMultiplier: 1,
    bets: {},
  });

  const [history, setHistory] = useState<number[]>([]);
  const [betAmount, setBetAmount] = useState<number>(0);
  const [autoCashOut, setAutoCashOut] = useState<number | null>(null);
  const [startingAt, setStartingAt] = useState<number>(0);

  const handleLastRoundInfo = ({
    roundId,
    bets,
    timestamp,
    last10Multipliers,
    isFinished,
    currentMultiplier,
    serverTime,
  }: ICrashRoundResponse) => {
    setHistory(last10Multipliers);
    setStartingAt((timestamp + 15) * 1000);

    const timeElapsed = serverTime - startingAt;

    setRound((prev) => ({
      ...prev,
      id: roundId,
      bets,
      currentMultiplier,
      state: timeElapsed > 0 ? ECrashStates.PREPARATION : ECrashStates.ROLLING,
    }));

    if (isFinished) {
      setRound((prev) => ({
        ...prev,
        state: ECrashStates.CRASHED,
        result: last10Multipliers[0],
      }));
    }
  };

  const handleRoundPreparation = ({
    roundId,
    serverTime,
    startingAt,
  }: IRoundPreparation) => {
    const startingAtMs = startingAt * 1000;

    const clientCurrentTime = Date.now();

    const timeOffset = serverTime - clientCurrentTime;

    const adjustedStartingAt = startingAtMs - timeOffset;

    setStartingAt(adjustedStartingAt);

    setRound((prev) => ({
      ...prev,
      id: roundId,
      state: ECrashStates.PREPARATION,
      currentMultiplier: 1,
      bets: {},
    }));
  };

  const handlePushBet = (bet: ICrashBet) => {
    setRound((prev) => ({
      ...prev,
      bets: {
        ...prev.bets,
        [bet.id]: bet,
      },
    }));
  };

  const handleSetMultiplier = ({
    roundId,
    multiplier,
  }: ICrashSetMultiplier) => {
    setRound((prev) => ({
      ...prev,
      id: roundId,
      state: ECrashStates.ROLLING,
      currentMultiplier: multiplier,
    }));
  };

  const handlePlayerCashedOut = ({ userId, multiplier }: ICrashCashOut) => {
    setRound((prev) => ({
      ...prev,
      bets: {
        ...prev.bets,
        [userId]: {
          ...prev.bets[userId],
          cashedOutAt: multiplier,
        },
      },
    }));
  };

  const handleEndRound = ({
    roundId,
    last10Multipliers,
  }: ICrashRoundResponse) => {
    setRound((prev) => ({
      ...prev,
      state: ECrashStates.CRASHED,
      result: last10Multipliers[0],
      currentMultiplier: last10Multipliers[0],
    }));

    setHistory(last10Multipliers);
  };

  const handlePlaceBet = async () => {
    await placeBet(betAmount, autoCashOut ? autoCashOut : undefined);
  };

  const handleCashOut = async () => {
    await cashOutBet();
  };

  useEffect(() => {
    socket.on("game:crash:lastRoundInfo", handleLastRoundInfo);
    socket.on("game:crash:preparation", handleRoundPreparation);
    socket.on("game:crash:pushBet", handlePushBet);
    socket.on("game:crash:setMultiplier", handleSetMultiplier);
    socket.on("game:crash:cashOut", handlePlayerCashedOut);
    socket.on("game:crash:endRound", handleEndRound);

    return () => {
      socket.off("game:crash:lastRoundInfo", handleLastRoundInfo);
      socket.off("game:crash:preparation", handleRoundPreparation);
      socket.off("game:crash:pushBet", handlePushBet);
      socket.off("game:crash:setMultiplier", handleSetMultiplier);
      socket.off("game:crash:cashOut", handlePlayerCashedOut);
      socket.off("game:crash:endRound", handleEndRound);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <CrashContext.Provider
      value={{
        round,
        history,
        betAmount,
        setBetAmount,
        autoCashOut,
        setAutoCashOut,
        startingAt,
        placeBet: handlePlaceBet,
        cashOut: handleCashOut,
      }}
    >
      {children}
    </CrashContext.Provider>
  );
};

const useCrashContext = () => {
  return useContext(CrashContext) as Required<ICrashContextProps>;
};

export { CrashContext, CrashContextProvider, useCrashContext };
