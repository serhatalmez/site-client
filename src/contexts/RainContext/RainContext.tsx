import React, {
  createContext,
  useState,
  useContext,
  useCallback,
  useMemo,
  useEffect,
} from "react";

import { useSocketContext } from "@/contexts/SocketContext/SocketContext";

import { IRainContext, IRain } from "@/contexts/RainContext/types";

import { joinRain, tipRain } from "@/features/rain/domain";

const RainContext = createContext<IRainContext | null>(null);

const RainContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [rain, setRain] = useState<IRain>({ updatedPrize: 0, updatedTimer: 0, serverSeed: "", entries: [] });

  const { socket } = useSocketContext();

  useEffect(() => {
    const handleNewRain = (rainUpdate: IRain) => {
      console.log("rain update", rainUpdate);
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
