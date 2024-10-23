"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { useAppContext } from "@/contexts/AppContext";
import { useSocketContext } from "@/contexts/SocketContext";

import { EPlinkoMode } from "@/features/plinko/constants";

import { IPlinkoContextProps, RowCount } from "@/contexts/PlinkoContext/types";

import {
  IBetResponse,
  IRoundResponse,
  IUserLastRoundsResponse,
} from "@/features/plinko/types";

import {
  getLastRounds,
  getRound,
  placeBet as placePlinkoBet,
} from "@/features/plinko/domain";
import { generateSha256Hash } from "@/utils/generateSha256Hash";

const PlinkoContext = createContext<IPlinkoContextProps | null>(null);

const PlinkoContextProvider = ({ children }: { children: React.ReactNode }) => {
  const { socket } = useSocketContext();
  const { me, isSiteLoading } = useAppContext();
  const [bet, setBet] = useState<IBetResponse | null>(null);
  const [socialBalls, setSocialBalls] = useState(true);
  const [hashedServerSeed, setHashedServerSeed] = useState("");
  const [history, setHistory] = useState<IRoundResponse[]>([]);
  const [userHistory, setUserHistory] = useState<IUserLastRoundsResponse>([]);
  const [betAmount, setBetAmount] = useState(0);
  const [mode, setMode] = useState<EPlinkoMode>(EPlinkoMode.EASY);
  const [rows, setRows] = useState<RowCount>(16);
  const [socialBallRound, setSocialBallRound] = useState<IRoundResponse | null>(
    null
  );

  const placeBet = async () => {
    const response = await placePlinkoBet(betAmount, rows, mode);
    if (response.success) {
      setBet(response.data);
      return response.data;
    }
    return {} as IBetResponse;
  };

  useEffect(() => {
    const fetchAndSet = async () => {
      const response = await getLastRounds();

      if (response.success) {
        setUserHistory(response.data);
      }
    };

    fetchAndSet();
  }, []);

  useEffect(() => {
    const fetchAndSet = async () => {
      const response = await getRound();

      if (response.success) {
        setHashedServerSeed(response.data.serverSeed);
      }
    };

    fetchAndSet();
  }, [bet]);

  const updateUserHistory = (multiplier: number) => {
    setUserHistory((prevHistory) => {
      const newHistory = [...prevHistory];

      if (newHistory.length + 1 > 10) {
        newHistory.pop();
      }

      newHistory.unshift({ multiplier });

      return newHistory;
    });
  };

  const updateHistory = (plinkoRound: IRoundResponse) => {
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
    if (isSiteLoading === false) {
      socket.off("game:plinko:lastRoundsInfo");
      socket.off("game:plinko:endRound");

      const handleLastRoundsInfo = (plinkoRounds: IRoundResponse[]) => {
        console.log("rounds coming", plinkoRounds);
        setHistory(
          plinkoRounds
          // .filter((round) =>
          //   round.isAnon
          //     ? round.userId !== generateSha256Hash(me?.id ?? "")
          //     : round.userId !== me?.id
          // )
        );
        console.log("history", history);
      };

      const handleEndRound = (plinkoRound: IRoundResponse) => {
        if (
          plinkoRound.isAnon
            ? plinkoRound.userId !== generateSha256Hash(me?.id ?? "")
            : plinkoRound.userId !== me?.id
        ) {
          if (socialBalls && rows === plinkoRound.rowCount) {
            setSocialBallRound(plinkoRound);
          } else {
            updateHistory(plinkoRound);
          }
        }
      };

      socket.on("game:plinko:lastRoundsInfo", handleLastRoundsInfo);
      socket.on("game:plinko:endRound", handleEndRound);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSiteLoading, me, socialBalls, rows, socket]);

  useEffect(() => {
    console.log("History updated", history);
  }, [history]);

  return (
    <PlinkoContext.Provider
      value={{
        placeBet,
        bet,
        socialBalls,
        setSocialBalls,
        socialBallRound,
        updateUserHistory,
        updateHistory,
        hashedServerSeed,
        history,
        userHistory,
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
