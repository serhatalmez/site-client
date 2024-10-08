/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { playUpgrader } from "@/features/upgrader/domains";

import {
  EUpgraderStates,
  IUpgraderContextProps,
  IUpgraderRound,
} from "@/contexts/UpgraderContext/types";

import { IUpgraderRoundResponse } from "@/features/upgrader/types";

import { calculateChance } from "@/utils/calculateChance";
import { useSocketContext } from "../SocketContext";

const UpgraderContext = createContext<IUpgraderContextProps>({
  round: {
    id: 0,
    chance: 0,
    multiplier: 0,
    targetPrice: 0,
    rollType: "UNDER",
    rolled: 0,
    fastAnimation: false,
    result: false,
    skins: [],
    state: EUpgraderStates.PREPARATION,
  },
  history: [],
  betAmount: 0,
  setBetAmount: () => {},
  placeBet: () => {},
  setRound: () => {},
});

const UpgraderContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { socket } = useSocketContext();

  const [round, setRound] = useState<IUpgraderRound>({
    id: 0,
    chance: 0,
    multiplier: 0,
    targetPrice: 0,
    rolled: 0,
    rollType: "UNDER",
    fastAnimation: false,
    result: false,
    skins: [],
    state: EUpgraderStates.PREPARATION,
  });
  const [history, setHistory] = useState<IUpgraderRoundResponse[]>([]);
  const [betAmount, setBetAmount] = useState<number>(0);

  useEffect(() => {
    const targetPrice = round.skins.reduce(
      (total, current) => total + current.price,
      0
    );

    console.log(betAmount);
    console.log(targetPrice);

    const multiplier = targetPrice / betAmount;
    const chance =
      targetPrice === 0 || betAmount === 0
        ? 0
        : calculateChance(betAmount, targetPrice);

    console.log(chance);
    setRound((prev) => ({
      ...prev,
      multiplier,
      chance,
      targetPrice,
    }));
  }, [betAmount, round.skins]);

  const handleLastRoundsInfo = (upgraderRounds: IUpgraderRoundResponse[]) => {
    setHistory(upgraderRounds);
  };

  const handleEndRound = (upgraderRound: IUpgraderRoundResponse) => {
    setHistory((prevHistory) => {
      const newHistory = [...prevHistory];
      newHistory.pop();

      newHistory.unshift(upgraderRound);

      return newHistory;
    });
  };

  useEffect(() => {
    socket.on("game:upgrader:lastRoundsInfo", handleLastRoundsInfo);
    socket.on("game:upgrader:endRound", handleEndRound);

    return () => {
      socket.off("game:upgrader:lastRoundsInfo", handleLastRoundsInfo);
      socket.on("game:upgrader:endRound", handleEndRound);
    };
  }, []);

  const placeBet = async () => {
    const skinNames = round.skins.map((skin) => skin.name);

    const { success, data: upgrader } = await playUpgrader(
      betAmount,
      skinNames,
      round.rollType,
      round.fastAnimation
    );

    if (success) {
      setRound((prev) => ({
        ...prev,
        id: upgrader.id,
        state: EUpgraderStates.ROLLING,
        result: upgrader.result,
        rolled: upgrader.rolled,
      }));
    }
  };

  return (
    <UpgraderContext.Provider
      value={{
        round,
        setRound,
        history,
        betAmount,
        setBetAmount,
        placeBet,
      }}
    >
      {children}
    </UpgraderContext.Provider>
  );
};

const useUpgraderContext = () => {
  return useContext(UpgraderContext) as Required<IUpgraderContextProps>;
};

export { UpgraderContext, UpgraderContextProvider, useUpgraderContext };
