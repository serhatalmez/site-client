/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import { createContext, useContext, useState } from "react";

import type { IBattleContextProps } from "@/contexts/BattleContext/types";
import { EBattleMode, EBattlePlayerMode } from "@/features/battles/constants";
import {
  callBots as callBotsDomain,
  createBattle as createBattleDomain,
  getActiveBattles as getActiveBattlesDomain,
  getBattleWithId,
  getCases as getCasesDomain,
  joinBattle as joinBattleDomain,
  openDemoCaseDomain,
  openSoloCaseDomain,
} from "@/features/battles/domain";
import type { ICase, ICreateBattleCase } from "@/features/battles/types";

const BattleContext = createContext<IBattleContextProps | null>(null);

const BattleContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [selectedCases, setSelectedCases] = useState<ICase[]>([]);
  const [allCases, setAllCases] = useState<ICase[]>([]);

  const [selectedVersus, setSelectedVersus] = useState<EBattlePlayerMode>(
    EBattlePlayerMode.ONE_V_ONE,
  );
  const [selectedMode, setSelectedMode] = useState<EBattleMode>(
    EBattleMode.NORMAL,
  );
  const [isPrivate, setIsPrivate] = useState(false);

  const getCases = async () => {
    const res = await getCasesDomain();
    const cases = res.data.map((item) => ({
      ...item,
      amount: 0,
      skins: item.skins?.map((skinItem: any) => ({
        id: skinItem.id,
        ticketStart: skinItem.ticketStart,
        ticketEnd: skinItem.ticketEnd,
        odds: skinItem.odds,
        price: skinItem.price,
        rarity: skinItem.rarity || "unknown",
        name: skinItem.skin.name,
        imageUrl: skinItem.skin.imageUrl,
      })),
    }));
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    setAllCases(cases);
    return cases;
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
    goldenSpin: boolean,
    isPrivate: boolean,
  ) => {
    const res = await createBattleDomain(
      selectedCases,
      playerMode,
      mode,
      goldenSpin,
      isPrivate,
    );

    return res.data;
  };

  const joinBattle = async (id: string, seat: number) => {
    joinBattleDomain(id, seat);
  };

  const callBots = async (id: string, seat: number) => {
    callBotsDomain(id, seat);
  };

  const openSoloCase = async (id: number, amount: number) => {
    const res = await openSoloCaseDomain(id, amount);

    return res;
  };

  const openDemoCase = async (id: number, amount: number) => {
    const res = await openDemoCaseDomain(id, amount);

    return res;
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
        selectedVersus,
        setSelectedVersus,
        selectedMode,
        setSelectedMode,
        isPrivate,
        setIsPrivate,
        allCases,
        openSoloCase,
        openDemoCase,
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
