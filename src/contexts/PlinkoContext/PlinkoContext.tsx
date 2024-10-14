/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { IPlinkoContextProps, RowCount } from "@/contexts/PlinkoContext/types";

import { IBetResponse, IRoundResponse } from "@/features/plinko/types";

import { getRound, placeBet as placePlinkoBet } from "@/features/plinko/domain";
import { EPlinkoMode } from "@/features/plinko/constants";
import { Ball } from "@/app/plinko/components/types/Ball";
import { useSocketContext } from "../SocketContext";

const PlinkoContext = createContext<IPlinkoContextProps>({
  bet: null,
  history: [],
  hashedServerSeed: "",
  betAmount: 0,
  setBetAmount: () => {},
  mode: EPlinkoMode.EASY,
  setMode: () => {},
  rows: 16,
  setRows: () => {},
  placeBet: async () => ({} as IBetResponse),
});

const PlinkoContextProvider = ({ children }: { children: React.ReactNode }) => {
  const { socket } = useSocketContext();

  const [bet, setBet] = useState<IBetResponse | null>(null);
  const [hashedServerSeed, setHashedServerSeed] = useState("");
  const [history, setHistory] = useState<IRoundResponse[]>([]);
  const [betAmount, setBetAmount] = useState(0);
  const [mode, setMode] = useState<EPlinkoMode>(EPlinkoMode.EASY);
  const [rows, setRows] = useState<RowCount>(16);

  const placeBet = async () => {
    const response = await placePlinkoBet(betAmount, rows, mode);

    if (response.success) {
      setBet(response.data);
    }

    return response.data;
  };

  useEffect(() => {
    const fetchAndSet = async () => {
      const response = await getRound();

      setHashedServerSeed(response.data.serverSeed);
    };

    fetchAndSet();
  }, [bet]);

  const handleLastRoundsInfo = (plinkoRounds: IRoundResponse[]) => {
    setHistory(plinkoRounds);
  };

  const handleEndRound = (plinkoRound: IRoundResponse) => {
    setHistory((prevHistory) => {
      const newHistory = [...prevHistory];

      if (newHistory.length + 1 > 10) {
        newHistory.pop();
      }

      newHistory.unshift(plinkoRound);

      return newHistory;
    });
  };

  useEffect(() => {
    socket.on("game:plinko:lastRoundsInfo", handleLastRoundsInfo);
    socket.on("game:plinko:endRound", handleEndRound);

    return () => {
      socket.off("game:plinko:lastRoundsInfo", handleLastRoundsInfo);
      socket.on("game:plinko:endRound", handleEndRound);
    };
  }, [socket]);

  return (
    <PlinkoContext.Provider
      value={{
        placeBet,
        bet,
        hashedServerSeed,
        history,
        betAmount,
        setBetAmount,
        mode,
        setMode,
        rows,
        setRows,
      }}
    >
      {children}
    </PlinkoContext.Provider>
  );
};

const usePlinkoContext = () => {
  return useContext(PlinkoContext) as Required<IPlinkoContextProps>;
};

export { PlinkoContext, PlinkoContextProvider, usePlinkoContext };
