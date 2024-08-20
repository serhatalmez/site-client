import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { ICrashContextProps, ICrashRound } from "./types";
import { ECrashStates } from "@/features/crash/types";
import { placeBet, cashout } from "@/features/crash/domains";
import { useAppContext } from "@/contexts/AppContext/AppContext";
import socket from "@/config/socket";

const CrashContext = createContext<ICrashContextProps>({
  round: {
    id: 0,
    state: ECrashStates.PREPARATION,
    result: null,
    currentMultiplier: 1,
    bets: {},
  },
  history: [],
  betAmount: 0,
  setBetAmount: () => {},
  autoCashout: 0,
  setAutoCashout: () => {},
  placeBet: async () => {},
  cashout: async () => {},
});

interface CrashContextProviderProps {
  children: ReactNode;
}

export const CrashContextProvider: React.FC<CrashContextProviderProps> = ({
  children,
}) => {
  const [round, setRound] = useState<ICrashRound>(CrashContext.round);
  const [history, setHistory] = useState<number[]>(CrashContext.history);
  const [betAmount, setBetAmount] = useState<number>(CrashContext.betAmount);
  const [autoCashout, setAutoCashout] = useState<number>(
    CrashContext.autoCashout
  );

  const { user } = useAppContext();

  useEffect(() => {
    socket.on("crash:info", handleCrashInfo);
    socket.on("crash:preparation", handleRoundPreparation);
    socket.on("crash:pushBet", handlePushBet);
    socket.on("crash:startRolling", handleStartRolling);
    socket.on("crash:draw", handleDraw);
    socket.on("crash:playerCashedOut", handlePlayerCashedOut);
    socket.on("crash:explode", handleExplode);

    socket.emit("crash:subscribe");

    return () => {
      socket.off("crash:info", handleCrashInfo);
      socket.off("crash:preparation", handleRoundPreparation);
      socket.off("crash:pushBet", handlePushBet);
      socket.off("crash:startRolling", handleStartRolling);
      socket.off("crash:draw", handleDraw);
      socket.off("crash:playerCashedOut", handlePlayerCashedOut);
      socket.off("crash:explode", handleExplode);

      socket.emit("crash:unsubscribe");
    };
  }, []);

  const handleCrashInfo = (data: { round: ICrashRound; history: number[] }) => {
    setRound(data.round);
    setHistory(data.history);
  };

  const handleRoundPreparation = (data: { roundId: number }) => {
    setRound((prev) => ({
      ...prev,
      id: data.roundId,
      state: ECrashStates.PREPARATION,
      bets: {},
    }));
  };

  const handlePushBet = (data: ICrashRound["bets"][string]) => {
    setRound((prev) => ({
      ...prev,
      bets: {
        ...prev.bets,
        [data.user.id]: data,
      },
    }));
  };

  const handleStartRolling = () => {
    setRound((prev) => ({
      ...prev,
      state: ECrashStates.ROLLING,
      currentMultiplier: 1,
    }));
  };

  const handleDraw = (data: { currentMultiplier: number }) => {
    setRound((prev) => ({
      ...prev,
      currentMultiplier: data.currentMultiplier,
    }));
  };

  const handlePlayerCashedOut = (data: {
    userId: string;
    cashedOut: number;
  }) => {
    setRound((prev) => ({
      ...prev,
      bets: {
        ...prev.bets,
        [data.userId]: {
          ...prev.bets[data.userId],
          cashedOut: data.cashedOut,
        },
      },
    }));
  };

  const handleExplode = (data: { multiplier: number }) => {
    setRound((prev) => ({
      ...prev,
      state: ECrashStates.CRASHED,
      currentMultiplier: data.multiplier,
    }));
    setHistory((prev) => [data.multiplier, ...prev.slice(0, 9)]);
  };

  const handlePlaceBet = async () => {
    try {
      await placeBet(betAmount, autoCashout);
    } catch (error) {
      console.error("Failed to place bet:", error);
    }
  };

  const handleCashout = async () => {
    try {
      await cashout();
    } catch (error) {
      console.error("Failed to cashout:", error);
    }
  };

  return (
    <CrashContext.Provider
      value={{
        round,
        history,
        betAmount,
        setBetAmount,
        autoCashout,
        setAutoCashout,
        placeBet: handlePlaceBet,
        cashout: handleCashout,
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
