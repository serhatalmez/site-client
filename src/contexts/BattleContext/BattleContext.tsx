/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { IBattleContextProps } from "@/contexts/BattleContext/types";

import {
  getCases as getCasesDomain,
  createBattle as createBattleDomain,
  getActiveBattles as getActiveBattlesDomain,
  getBattleWithId,
  joinBattle as joinBattleDomain,
  callBots as callBotsDomain,
} from "@/features/battles/domain";

import { ICase, ICreateBattleCase } from "@/features/battles/types";

import { EBattleMode, EBattlePlayerMode } from "@/features/battles/constants";

const BattleContext = createContext<IBattleContextProps>({
  selectedCases: [],
  setSelectedCases: () => {},
  getCases: async () => {
    return [];
  },
  createBattle: async () => {
    return {
      id: "",
    };
  },
  getActiveBattles: async () => {
    return [];
  },
  getBattle: async () => {
    return null;
  },
  joinBattle: async () => {},
  callBots: async () => {},
});

const BattleContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [selectedCases, setSelectedCases] = useState<ICase[]>([]);

  const getCases = async () => {
    const res = await getCasesDomain();

    return res.data.map((item) => ({ ...item, amount: 0 }));
  };

  const getBattle = async (id: string) => {
    const res = await getBattleWithId(id);

    return res.data;
  };

  const getActiveBattles = async () => {
    const res = await getActiveBattlesDomain();

    return res.data;
  };

  const createBattle = async (
    selectedCases: ICreateBattleCase[],
    playerMode: EBattlePlayerMode,
    mode: EBattleMode,
    goldenSpin: boolean
  ) => {
    const res = await createBattleDomain(selectedCases, playerMode, mode, goldenSpin);

    return res.data;
  };

  const joinBattle = async (id: string, seat: number) => {
    joinBattleDomain(id, seat);
  };

  const callBots = async (id: string) => {
    callBotsDomain(id);
  };

  return (
    <BattleContext.Provider
      value={{
        selectedCases: selectedCases.filter((_case) => _case.amount),
        setSelectedCases,
        getCases,
        getBattle,
        createBattle,
        getActiveBattles,
        joinBattle,
        callBots,
      }}
    >
      {children}
    </BattleContext.Provider>
  );
};

const useBattleContext = () => {
  return useContext(BattleContext) as Required<IBattleContextProps>;
};

export { BattleContext, BattleContextProvider, useBattleContext };
