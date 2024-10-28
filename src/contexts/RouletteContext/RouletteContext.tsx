"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useSocketContext } from "@/contexts/SocketContext";

import { placeBet as placeRouletteBet } from "@/features/roulette/domains";

import {
  ERouletteColors,
  ERouletteStates,
  IRouletteBet,
  IRouletteContextProps,
  IRouletteRound,
} from "@/contexts/RouletteContext/types";

import {
  IRouletteRoundResponse,
  IRoundPreparation,
} from "@/features/roulette/types";

const RouletteContext = createContext<IRouletteContextProps | null>(null);

const RouletteContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { socket } = useSocketContext();

  const [round, setRound] = useState<IRouletteRound>({
    id: 0,
    state: ERouletteStates.PREPARATION,
    result: null,
    wobble: 0,
    bets: {
      [ERouletteColors.RED]: {},
      [ERouletteColors.BLACK]: {},
      [ERouletteColors.GOLD]: {},
    },
  });

  const [startingAt, setStartingAt] = useState<number>(0);
  const [serverTime, setServerTime] = useState<number>(0);
  const [history, setHistory] = useState<number[]>([]);
  const [counts, setCounts] = useState<Record<ERouletteColors, number>>({
    [ERouletteColors.RED]: 0,
    [ERouletteColors.BLACK]: 0,
    [ERouletteColors.GOLD]: 0,
  });

  const [betAmount, setBetAmount] = useState<number>(0);

  const handleLastRoundInfo = ({
    roundId,
    bets,
    timestamp,
    last10Rolls,
    wobble,
    isFinished,
    counts,
    serverTime,
  }: IRouletteRoundResponse) => {
    setHistory(last10Rolls);
    setCounts(counts);
    setStartingAt((timestamp + 15) * 1000);
    setServerTime(serverTime);

    setRound((prev) => ({
      ...prev,
      id: roundId,
      bets: bets,
    }));

    const timeElapsed = serverTime - (timestamp + 15) * 1000;

    if (isFinished) {
      setRound((prev) => ({
        ...prev,
        wobble,
        state: ERouletteStates.SPINNING,
        result: last10Rolls[0],
      }));

      setTimeout(() => {
        setRound((prev) => ({
          ...prev,
          state: ERouletteStates.FINISHED,
        }));
      }, 8000 - timeElapsed);
    }
  };

  const handleRoundPreparation = ({
    startingAt,
    serverTime,
    roundId,
  }: IRoundPreparation) => {
    const startingAtMs = startingAt * 1000;

    const clientCurrentTime = Date.now();

    const timeOffset = serverTime - clientCurrentTime;

    const adjustedStartingAt = startingAtMs - timeOffset;

    setStartingAt(adjustedStartingAt);

    setRound((prev) => ({
      ...prev,
      id: roundId,
      state: ERouletteStates.PREPARATION,
      bets: {
        [ERouletteColors.RED]: {},
        [ERouletteColors.BLACK]: {},
        [ERouletteColors.GOLD]: {},
      },
    }));
  };

  const handlePushBet = (bet: IRouletteBet) => {
    setRound((prev) => ({
      ...prev,
      bets: {
        ...prev.bets,
        [bet.color]: {
          ...prev.bets[bet.color],
          [bet.id]: bet,
        },
      },
    }));
  };

  const handleEndRound = ({
    roundId,
    last10Rolls,
    wobble,
    counts,
    serverTime,
  }: IRouletteRoundResponse) => {
    setServerTime(serverTime);

    setRound((prev) => ({
      ...prev,
      id: roundId,
      wobble,
      state: ERouletteStates.SPINNING,
      result: last10Rolls[0],
    }));

    setTimeout(() => {
      setHistory(last10Rolls);
      setCounts(counts);

      setRound((prev) => ({
        ...prev,
        state: ERouletteStates.FINISHED,
      }));
    }, 8000);
  };

  useEffect(() => {
    socket.on("game:roulette:lastRoundInfo", handleLastRoundInfo);
    socket.on("game:roulette:preparation", handleRoundPreparation);
    socket.on("game:roulette:pushBet", handlePushBet);
    socket.on("game:roulette:endRound", handleEndRound);

    return () => {
      socket.off("game:roulette:lastRoundInfo", handleLastRoundInfo);
      socket.off("game:roulette:preparation", handleRoundPreparation);
      socket.off("game:roulette:pushBet", handlePushBet);
      socket.off("game:roulette:endRound", handleEndRound);
    };
  }, [socket]);

  const placeBet = async (color: ERouletteColors) => {
    await placeRouletteBet(betAmount, color);
  };

  return (
    <RouletteContext.Provider
      value={{
        round,
        startingAt,
        history,
        counts,
        betAmount,
        serverTime,
        setBetAmount,
        placeBet,
      }}
    >
      {children}
    </RouletteContext.Provider>
  );
};

const useRouletteContext = () => {
  return useContext(RouletteContext) as Required<IRouletteContextProps>;
};

export { RouletteContext, RouletteContextProvider, useRouletteContext };
