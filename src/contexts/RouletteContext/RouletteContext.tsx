/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { placeBet as placeRouletteBet } from "@/features/roulette/domains";

import { useAppContext } from "@/contexts/AppContext/AppContext";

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

import socket from "@/config/socket";

const RouletteContext = createContext<IRouletteContextProps>({
  round: {
    id: 0,
    state: ERouletteStates.PREPARATION,
    result: null,
    wobble: 0,
    bets: {
      [ERouletteColors.RED]: {},
      [ERouletteColors.BLACK]: {},
      [ERouletteColors.GOLD]: {},
    },
  },
  startingAt: 0,
  history: [],
  counts: {
    [ERouletteColors.RED]: 0,
    [ERouletteColors.BLACK]: 0,
    [ERouletteColors.GOLD]: 0,
  },
  betAmount: 0,
  setBetAmount: () => {},
  placeBet: () => {},
});

const RouletteContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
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
  const { decreaseUserBalance } = useAppContext();

  const [startingAt, setStartingAt] = useState<number>(0);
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
  }: IRouletteRoundResponse) => {
    setHistory(last10Rolls);
    setCounts(counts);
    setStartingAt((timestamp + 15) * 1000);

    console.log('context', roundId)

    setRound((prev) => ({
      ...prev,
      id: roundId,
      bets: bets,
    }));

    const currentTime = Date.now();
    const timeElapsed = currentTime - startingAt;

    if (isFinished) {
      setRound((prev) => ({
        ...prev,
        wobble,
        state: ERouletteStates.SPINNING,
        result: last10Rolls[0],
      }));

      // $refs.game.spin(last10Rolls[0], wobble, timeElapsed);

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
    roundId,
  }: IRoundPreparation) => {
    setStartingAt(startingAt * 1000);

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

  const handlePushBet = ({
    id,
    color,
    amount,
    avatar,
    displayName,
    xp,
  }: IRouletteBet) => {
    const _round = { ...round };

    if (!_round.bets[color][id]) {
      _round.bets[color][id] = {
        id,
        color,
        amount,
        avatar,
        displayName,
        xp,
      };
    } else {
      _round.bets[color][id].amount += amount;
    }

    setRound(_round);
  };

  const handleEndRound = ({
    roundId,
    last10Rolls,
    wobble,
    counts,
  }: IRouletteRoundResponse) => {
    setRound((prev) => ({
      ...prev,
      id: roundId,
      wobble,
      state: ERouletteStates.SPINNING,
      result: last10Rolls[0],
    }));

    // this.$refs.game.spin(last10Rolls[0], wobble);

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
  }, []);

  const placeBet = async (color: ERouletteColors) => {
    const result = await placeRouletteBet(betAmount, color);

    if (result.success) {
      decreaseUserBalance(betAmount);
      setBetAmount(0)
    }
  };

  return (
    <RouletteContext.Provider
      value={{
        round,
        startingAt,
        history,
        counts,
        betAmount,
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
