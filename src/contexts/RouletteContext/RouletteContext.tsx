"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import type {
  IRouletteBet,
  IRouletteContextProps,
  IRouletteRound,
  IRoulleteProvablyFair,
} from "@/contexts/RouletteContext/types";
import {
  ERouletteColors,
  ERouletteStates,
} from "@/contexts/RouletteContext/types";
import { useServerTime } from "@/features/app/hooks/useServerTime";
import { useAppStore } from "@/features/app/store";
import { placeBet as placeRouletteBet } from "@/features/roulette/domains";
import type { IRouletteRoundResponse } from "@/features/roulette/types";
import { GameType } from "@/features/site/types";
import { useSocket } from "@/hooks/useSocket";
import { useSocketRoom } from "@/hooks/useSocketRoom";
import { trackBet } from "@/utils/google";

const RouletteContext = createContext<IRouletteContextProps | null>(null);

const RouletteContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const getServerTime = useServerTime();

  const [round, setRound] = useState<IRouletteRound>({
    id: 0,
    state: ERouletteStates.PREPARATION,
    result: null,
    wobble: 0,
    bets: {
      [ERouletteColors.RED]: {},
      [ERouletteColors.BLACK]: {},
      [ERouletteColors.GOLD]: {},
      [ERouletteColors.BAIT]: {},
    },
    provablyFair: {
      eosBlockId: null,
      serverSeed: "",
      publicSeed: "",
    },
  });

  const [startingAt, setStartingAt] = useState<number>(0);
  const [history, setHistory] = useState<number[]>([]);
  const [counts, setCounts] = useState<Record<ERouletteColors, number>>({
    [ERouletteColors.RED]: 0,
    [ERouletteColors.BLACK]: 0,
    [ERouletteColors.GOLD]: 0,
    [ERouletteColors.BAIT]: 0,
  });

  const [betAmount, setBetAmount] = useState<number>(0);

  const { houseEdge } = useAppStore(
    useShallow((state) => ({
      houseEdge: state.houseEdge,
    })),
  );

  const handleLastRoundInfo = useCallback(
    ({
      roundId,
      bets,
      timestamp,
      last10Rolls,
      wobble,
      isFinished,
      counts,
      publicSeed,
      serverSeed,
      eosBlockId,
    }: IRouletteRoundResponse) => {
      setHistory(last10Rolls);
      setCounts(counts);
      setStartingAt((timestamp + 15) * 1000);

      setRound((prev) => ({
        ...prev,
        id: roundId,
        bets,
        provablyFair: {
          eosBlockId,
          serverSeed,
          publicSeed,
        },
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
  const handleUpdateRound = (update: IRouletteRoundResponse) => {
    if (update.startingAt) {
      setStartingAt(update.startingAt * 1000);

      setRound((prev) => ({
        ...prev,
        id: update.roundId,
        state: ERouletteStates.PREPARATION,
        result: null,
        bets: {
          [ERouletteColors.RED]: {},
          [ERouletteColors.BLACK]: {},
          [ERouletteColors.GOLD]: {},
          [ERouletteColors.BAIT]: {},
        },
      }));
      return;
    }

    if (update.last10Rolls?.length && update.wobble !== undefined) {
      setRound((prev) => ({
        ...prev,
        id: update.roundId,
        wobble: update.wobble,
        state: ERouletteStates.SPINNING,
        result: update.last10Rolls[0],
      }));

      const spinTimeout = setTimeout(() => {
        setHistory(update.last10Rolls);
        if (update.counts) {
          setCounts(update.counts);
        }

        setRound((prev) => ({
          ...prev,
          state: ERouletteStates.FINISHED,
        }));
      }, 8000);

      return () => clearTimeout(spinTimeout);
    }
  };

  const handleProvablyFair = ({
    eosBlockId,
    serverSeed,
  }: IRoulleteProvablyFair) => {
    setRound((prev) => {
      const newState = {
        ...prev,
        provablyFair: {
          ...prev.provablyFair,
          eosBlockId: eosBlockId ?? prev.provablyFair.eosBlockId,
          serverSeed: serverSeed ?? prev.provablyFair.serverSeed,
        },
      };

      return newState;
    });
  };

  useSocketRoom("roulette");

  useSocket({
    event: "game:roulette:lastRoundInfo",
    handler: handleLastRoundInfo,
  });

  useSocket({
    event: "game:roulette:pushBet",
    handler: handlePushBet,
  });

  useSocket({
    emit: "game:roulette:getLastRoundInfo",
  });

  useSocket({
    event: "game:roulette:update",
    handler: handleUpdateRound,
  });

  useSocket({
    event: "game:roulette:hashedServerSeed",
    handler: handleProvablyFair,
  });

  useSocket({
    event: "game:roulette:eosId",
    handler: handleProvablyFair,
  });

  const placeBet = (color: ERouletteColors) => {
    (async () => {
      const res = await placeRouletteBet(betAmount, color);

      trackBet(
        res.data.data.transactionId,
        houseEdge.ROULETTE,
        GameType.ROULETTE,
        betAmount,
      );
    })();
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
