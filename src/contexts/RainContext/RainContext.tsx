"use client";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import type { IRain, IRainContext } from "@/contexts/RainContext/types";
import { useSocketContext } from "@/contexts/SocketContext/SocketContext";
import { joinRain, tipRain } from "@/features/rain/domain";

const RainContext = createContext<IRainContext | null>(null);

const RainContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [rain, setRain] = useState<IRain>({
    updatedPrize: 0,
    updatedTimer: 0,
    serverSeed: "",
    entries: [],
  });

  const { socket } = useSocketContext();

  useEffect(() => {
    const handleNewRain = (rainUpdate: IRain) => {
      setRain(rainUpdate);
    };

    socket.on("chat:rain:update", handleNewRain);
    return () => {
      socket.off("chat:rain:update", handleNewRain);
    };
  }, [socket]);

  const onJoinRain = useCallback(() => {
    joinRain();
  }, []);

  const onTipRain = useCallback((amount: number) => {
    tipRain(amount);
  }, []);

  return (
    <RainContext.Provider
      value={{
        rain,
        onJoinRain,
        onTipRain,
      }}
    >
      {children}
    </RainContext.Provider>
  );
};

const useRainContext = () => {
  return useContext(RainContext) as Required<IRainContext>;
};

export { RainContext, RainContextProvider, useRainContext };
