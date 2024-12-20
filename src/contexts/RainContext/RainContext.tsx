"use client";
import React, { createContext, useCallback, useContext, useState } from "react";

import type { IRain, IRainContext } from "@/contexts/RainContext/types";
import { joinRain, tipRain } from "@/features/rain/domain";
import { useSocket } from "@/hooks/useSocket";

const RainContext = createContext<IRainContext | null>(null);

const RainContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [rain, setRain] = useState<IRain>({
    updatedPrize: 0,
    updatedTimer: 0,
    serverSeed: "",
    entries: [],
  });

  const handleNewRain = (rainUpdate: IRain) => {
    setRain(rainUpdate);
  };

  useSocket({
    event: "chat:rain:update",
    handler: handleNewRain,
  });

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
