import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { ICrashContextProps, ICrashRound } from "./types";
import {
  ECrashStates,
  ICrashRoundResponse,
  ICrashBet,
  IRoundPreparation,
  ICrashSetMultiplier,
  ICrashCashOut,
} from "@/features/crash/types";
import { placeBet, cashOutBet } from "@/features/crash/domains";
import socket from "@/config/socket";

const CrashContext = createContext<ICrashContextProps>({
  round: {
    id: 0,
    state: ECrashStates.PREPARATION,
    result: null,
    currentMultiplier: 1,
    bets: {},
  },
  startingAt: 0,
  history: [],
  betAmount: 0,
  setBetAmount: () => {},
  autoCashOut: 0,
  setAutoCashOut: () => {},
  placeBet: async () => {},
  cashOut: async () => {},
});

export const CrashContextProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [round, setRound] = useState<ICrashRound>({
    id: 0,
    state: ECrashStates.PREPARATION,
    result: null,
    currentMultiplier: 1,
    bets: {},
  });
  const [history, setHistory] = useState<number[]>([]);
  const [betAmount, setBetAmount] = useState<number>(0);
  const [autoCashOut, setAutoCashOut] = useState<number>(0);
  const [startingAt, setStartingAt] = useState<number>(0);

  const handleLastRoundInfo = ({
    roundId,
    bets,
    timestamp,
    last10Multipliers,
    isFinished,
    currentMultiplier,
  }: ICrashRoundResponse) => {
    setHistory(history);
    setStartingAt((timestamp + 15) * 1000);

    const currentTime = Date.now();
    const timeElapsed = currentTime - startingAt;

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
    startingAt,
  }: IRoundPreparation) => {
    setStartingAt(startingAt * 1000);

    setRound((prev) => ({
      ...prev,
      id: roundId,
      state: ECrashStates.PREPARATION,
      bets: {},
    }));
  };

  const handlePushBet = (bet: ICrashBet) => {
    setRound((prev) => ({
      ...prev,
      bets: {
        ...prev.bets,
        [bet.user.id]: bet,
      },
    }));
  };

  const handleSetMultiplier = ({
    roundId,
    currentMultiplier,
  }: ICrashSetMultiplier) => {
    setRound((prev) => ({
      ...prev,
      id: roundId,
      state: ECrashStates.ROLLING,
      currentMultiplier: currentMultiplier,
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
      id: roundId,
      state: ECrashStates.CRASHED,
      result: last10Multipliers[0],
      currentMultiplier: last10Multipliers[0],
    }));

    setHistory(last10Multipliers);
  };

  const handlePlaceBet = async () => {
    try {
      await placeBet(betAmount, autoCashOut);
    } catch (error) {
      console.error("Failed to place bet:", error);
    }
  };

  const handleCashOut = async () => {
    try {
      await cashOutBet();
    } catch (error) {
      console.error("Failed to cashOut:", error);
    }
  };

  useEffect(() => {
    socket.on("game:crash:lastRoundInfo", handleLastRoundInfo);
    socket.on("game:crash:preparation", handleRoundPreparation);
    socket.on("game:crash:pushBet", handlePushBet);
    socket.on("game:crash:setMultiplier", handleSetMultiplier);
    socket.on("game:crash:cashOut", handlePlayerCashedOut);
    socket.on("game:crash:endRound", handleEndRound);

    socket.emit("crash:subscribe");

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

export const useCrashContext = () => {
  const context = useContext(CrashContext);
  if (context === undefined) {
    throw new Error(
      "useCrashContext must be used within a CrashContextProvider"
    );
  }
  return context;
};

export { CrashContext };
