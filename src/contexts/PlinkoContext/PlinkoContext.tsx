"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import type {
  IPlinkoContextProps,
  RowCount,
} from "@/contexts/PlinkoContext/types";
import { useAppStore } from "@/features/app/store";
import { EPlinkoMode } from "@/features/plinko/constants";
import {
  getLastRounds,
  placeBet as placePlinkoBet,
} from "@/features/plinko/domain";
import type {
  IBetResponse,
  IRoundResponse,
  IUserLastRoundsResponse,
} from "@/features/plinko/types";
import { useSocket } from "@/hooks/useSocket";
import { ButtonContexts, ButtonTypes } from "@/types/google";
import { generateSha256Hash } from "@/utils/generate-sha256-hash";
import { trackButtonClick } from "@/utils/google";

const PlinkoContext = createContext<IPlinkoContextProps | null>(null);

const PlinkoContextProvider = ({ children }: { children: React.ReactNode }) => {
  const { me, isSiteLoading } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      isSiteLoading: state.isSiteLoading,
    })),
  );

  const [bet, setBet] = useState<IBetResponse | null>(null);
  const [socialBalls, setSocialBalls] = useState(true);
  const [history, setHistory] = useState<IRoundResponse[]>([]);
  const [userHistory, setUserHistory] = useState<IUserLastRoundsResponse>([]);
  const [betAmount, setBetAmount] = useState(0);
  const [mode, setMode] = useState<EPlinkoMode>(EPlinkoMode.EASY);
  const [rows, setRows] = useState<RowCount>(16);
  const [socialBallRound, setSocialBallRound] = useState<IRoundResponse | null>(
    null,
  );

  const placeBet = async () => {
    const response = await placePlinkoBet(betAmount, rows, mode);
    trackButtonClick({
      button_type: ButtonTypes.PLAY_GAME,
      button_context: ButtonContexts.GAME_PAGE,
      game_name: "plinko",
    });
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

    if (me) {
      fetchAndSet();
    }
  }, []);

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

      if (newHistory.length + 1 > 9) {
        newHistory.pop();
      }

      newHistory.unshift(plinkoRound);

      return newHistory;
    });
  };

  const handleLastRoundsInfo = (plinkoRounds: IRoundResponse[]) => {
    const newHistory = plinkoRounds.filter((round) =>
      round.isAnon
        ? round.userId !== generateSha256Hash(me?.id ?? "")
        : round.userId !== me?.id,
    );

    const placeholders: IRoundResponse[] = new Array(10 - newHistory.length)
      .fill(null)
      .map(() => ({
        amount: 1,
        avatar: "/assets/img/avatars/anonymous.jpg",
        isAnon: false,
        multiplier: 1,
        position: 0,
        rowCount: 0,
        userId: Math.random().toString(),
        displayName: "Anonymous",
      }));

    const filledEntries = [...newHistory, ...placeholders];

    setHistory(filledEntries);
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

  useSocket({
    event: "game:plinko:endRound",
    handler: handleEndRound,
  });

  useSocket({
    event: "game:plinko:lastRoundsInfo",
    handler: handleLastRoundsInfo,
  });

  useSocket({
    emit: "game:plinko:getLastRoundsInfo",
  });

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
