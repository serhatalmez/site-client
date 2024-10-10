import React, {
  createContext,
  useState,
  useContext,
  useCallback,
  useMemo,
  useEffect,
} from "react";
import { joinRain, tipRain } from "@/features/chat/domain";
import { IRainContext, IRain } from "./types";
import { useSocketContext } from "@/contexts/SocketContext/SocketContext";

const RainContext = createContext<IRainContext | null>(null);

export const RainContextProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [rain, setRain] = useState<IRain>({ updatedPrize: 0, updatedTimer: 0 });

  const { socket } = useSocketContext();

  useEffect(() => {
    const handleNewRain = (rainUpdate: IRain) => {
      setRain(rainUpdate);
    };

    socket.on("chat:rain:update", handleNewRain);

    return () => {
      socket.off("chat:rain:update", handleNewRain);
    };
  }, []);

  const onJoinRain = useCallback(() => {
    console.log("Joining Rain");
    joinRain();
  }, []);

  const onTipRain = useCallback((amount: number) => {
    console.log("Tipping Rain");
    tipRain(amount);
  }, []);

  const value = useMemo(
    () => ({
      rain,
      onJoinRain,
      onTipRain,
    }),
    [rain, onJoinRain, onTipRain]
  );

  return <RainContext.Provider value={value}>{children}</RainContext.Provider>;
};

export const useRainContext = (): IRainContext => {
  const context = useContext(RainContext);
  if (context === null) {
    throw new Error("useRainContext must be used within a RainProvider");
  }
  return context;
};
