"use client";

import { createContext, useContext, useEffect, useState } from "react";

import type { ICoinflipContextProps } from "@/contexts/CoinflipContext/types";
import { ECoinflipMode, ECoinflipSide } from "@/features/coinflip/constants";
import {
  callBots as callBotsDomain,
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

import { useSocketContext } from "../SocketContext";

const CoinflipContext = createContext<ICoinflipContextProps | null>(null);

const CoinflipContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { socket } = useSocketContext();
  const [mode, setMode] = useState<ECoinflipMode>(ECoinflipMode.NORMAL);
  const [side, setSide] = useState<ECoinflipSide>(ECoinflipSide.YELLOW);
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

  const callBots = async (id: string) => {
    callBotsDomain(id);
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

  useEffect(() => {
    socket.on("game:coinflips:update", updateCoinflip);

    getActiveCoinflips().then((coinflips) => {
      setActiveCoinflips(coinflips);
    });

    socket.on("game:coinflips:create", addCoinflip);

    return () => {
      socket.off("game:coinflips:update", updateCoinflip);
      socket.off("game:coinflips:create", addCoinflip);
    };
  }, []);

  const placeBet = async () => {
    const response = await createCoinflipDomain({
      amount,
      isPrivate,
      side,
      mode: ECoinflipMode.NORMAL,
    });

    return response.success;
  };

  useEffect(() => {
    console.log({
      mode,
      side,
      isPrivate,
      amount,
    });
  }, [mode, side, isPrivate, amount]);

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
        createCoinflip,
        getActiveCoinflips,
        getCoinflip,
        joinCoinflip,
        callBots,
        placeBet,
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
