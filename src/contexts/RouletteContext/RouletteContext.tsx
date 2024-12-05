"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useShallow } from "zustand/react/shallow";

import type {
  IRouletteBet,
  IRouletteContextProps,
  IRouletteRound,
} from "@/contexts/RouletteContext/types";
import {
  ERouletteColors,
  ERouletteStates,
} from "@/contexts/RouletteContext/types";
import { useSocketContext } from "@/contexts/SocketContext";
import { useAppStore } from "@/features/app/store";
import { placeBet as placeRouletteBet } from "@/features/roulette/domains";
import type {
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
  const { getServerTime } = useAppStore(
    useShallow((state) => ({
      getServerTime: state.getServerTime,
    })),
  );
  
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
  const [history, setHistory] = useState<number[]>([]);
  const [counts, setCounts] = useState<Record<ERouletteColors, number>>({
    [ERouletteColors.RED]: 0,
    [ERouletteColors.BLACK]: 0,
    [ERouletteColors.GOLD]: 0,
  });

  const [betAmount, setBetAmount] = useState<number>(0);

  const [muted, setMuted] = useState<boolean>(false);

  const handleLastRoundInfo = useCallback(
    ({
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

      setRound((prev) => ({
        ...prev,
        id: roundId,
        bets,
      }));

      const timeElapsed = getServerTime() - (timestamp + 15) * 1000;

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
    },
    [getServerTime],
  );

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
  }: IRouletteRoundResponse) => {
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

    socket.emit("game:roulette:getLastRoundInfo");

    return () => {
      socket.off("game:roulette:lastRoundInfo", handleLastRoundInfo);
      socket.off("game:roulette:preparation", handleRoundPreparation);
      socket.off("game:roulette:pushBet", handlePushBet);
      socket.off("game:roulette:endRound", handleEndRound);
    };
  }, [handleLastRoundInfo, socket]);

  const placeBet = (color: ERouletteColors) => {
    placeRouletteBet(betAmount, color);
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
        muted,
        setMuted,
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
