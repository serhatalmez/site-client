"use client";

import { createContext, useContext, useState } from "react";

import type { ICoinflipContextProps } from "@/contexts/CoinflipContext/types";
import { ECoinflipMode, ECoinflipSide } from "@/features/coinflip/constants";
import {
  callBots as callBotsDomain,
  createCoinflip as createCoinflipDomain,
  getActiveCoinflips as getActiveCoinflipsDomain,
  getCoinflipWithId as getCoinflipWithIdDomain,
  joinCoinflip as joinCoinflipDomain,
} from "@/features/coinflip/domain";
import type { ICreateCoinflip, IJoinCoinflip } from "@/features/coinflip/types";

const CoinflipContext = createContext<ICoinflipContextProps | null>(null);

const CoinflipContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [mode, setMode] = useState<ECoinflipMode>(ECoinflipMode.NORMAL);
  const [side, setSide] = useState<ECoinflipSide>(ECoinflipSide.YELLOW);
  const [isPrivate, setIsPrivate] = useState(false);
  const [amount, setAmount] = useState(0);

  const createCoinflip = async (coinflipData: ICreateCoinflip) => {
    const res = await createCoinflipDomain(coinflipData);

    return res.data;
  };

  const getCoinflip = async (id: string) => {
    const res = await getCoinflipWithIdDomain(id);

    return res.data;
  };

  const getActiveCoinflips = async () => {
    const res = await getActiveCoinflipsDomain();

    return res.data;
  };

  const joinCoinflip = async (coinflipData: IJoinCoinflip) => {
    joinCoinflipDomain(coinflipData);
  };

  const callBots = async (id: string) => {
    callBotsDomain(id);
  };

  return (
    <CoinflipContext.Provider
      value={{
        mode,
        setMode,
        side,
        setSide,
        isPrivate,
        setIsPrivate,
        amount,
        setAmount,
        createCoinflip,
        getActiveCoinflips,
        getCoinflip,
        joinCoinflip,
        callBots,
      }}
    >
      {children}
    </CoinflipContext.Provider>
  );
};

const useCoinflipContext = () => {
  return useContext(CoinflipContext) as Required<ICoinflipContextProps>;
};

export { CoinflipContext, CoinflipContextProvider, useCoinflipContext };
