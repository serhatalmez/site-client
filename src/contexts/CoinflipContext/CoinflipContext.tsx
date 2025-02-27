"use client";

import { createContext, useContext, useEffect, useState } from "react";

import type { ICoinflipContextProps } from "@/contexts/CoinflipContext/types";
import { ECoinflipMode, ECoinflipSide } from "@/features/coinflip/constants";
import {
  callBot as callBotDomain,
  createCoinflip as createCoinflipDomain,
  getActiveCoinflips as getActiveCoinflipsDomain,
  getCoinflipWithId as getCoinflipWithIdDomain,
  joinCoinflip as joinCoinflipDomain,
} from "@/features/coinflip/domain";
import type {
  ICoinflip,
  ICreateCoinflip,
  IJoinCoinflip,
} from "@/features/coinflip/types";
import { useSocket } from "@/hooks/useSocket";
import { ButtonContexts, ButtonTypes } from "@/types/google";
import { trackButtonClick } from "@/utils/google";

const CoinflipContext = createContext<ICoinflipContextProps | null>(null);

const CoinflipContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [mode, setMode] = useState<ECoinflipMode>(ECoinflipMode.NORMAL);
  const [side, setSide] = useState<ECoinflipSide>(ECoinflipSide.YELLOW);
  const [gamesAmount, setGamesAmount] = useState<number>(1);
  const [isPrivate, setIsPrivate] = useState(false);
  const [amount, setAmount] = useState(0);
  const [activeCoinflips, setActiveCoinflips] = useState<ICoinflip[]>([]);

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

  const callBot = async (id: string) => {
    callBotDomain(id);
  };

  const updateCoinflip = (coinflip: ICoinflip) => {
    setActiveCoinflips((coinflips) => {
      const index = coinflips.findIndex((b) => b.id === coinflip.id);

      if (index === -1) {
        return [...coinflips, coinflip];
      }

      coinflips[index] = coinflip;

      return [...coinflips];
    });
  };

  const addCoinflip = (coinflip: ICoinflip) => {
    setActiveCoinflips((coinflips) => {
      return [...coinflips, coinflip];
    });
  };

  useSocket({
    event: "game:coinflips:update",
    handler: updateCoinflip,
  });

  useSocket({
    event: "game:coinflips:create",
    handler: addCoinflip,
  });

  useEffect(() => {
    getActiveCoinflips().then((coinflips) => {
      setActiveCoinflips(coinflips);
    });
  }, []);

  const placeBet = async () => {
    trackButtonClick({
      button_type: ButtonTypes.PLAY_GAME,
      button_context: ButtonContexts.GAME_PAGE,
      game_name: "coinflip",
    });
    const response = await createCoinflipDomain({
      amount,
      isPrivate,
      side,
      gamesAmount,
      mode: ECoinflipMode.NORMAL,
    });

    return response.success;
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
        activeCoinflips,
        setActiveCoinflips,
        createCoinflip,
        getActiveCoinflips,
        getCoinflip,
        joinCoinflip,
        callBot,
        placeBet,
        gamesAmount,
        setGamesAmount,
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
