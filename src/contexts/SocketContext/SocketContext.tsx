"use client";

import { createContext, useContext, useEffect } from "react";
import { io } from "socket.io-client";

import { ISocketContextProps } from "@/contexts/SocketContext/types";
import { isBrowser } from "@/utils/isBrowser";

const SocketContext = createContext<ISocketContextProps | undefined>(undefined);

const SocketContextProvider = ({ children }: { children: React.ReactNode }) => {
  const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL as string, {
    withCredentials: true,
    autoConnect: isBrowser() ? true : false,
  });

  return (
    <SocketContext.Provider
      value={{
        socket,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

const useSocketContext = () => {
  return useContext(SocketContext) as Required<ISocketContextProps>;
};

export { SocketContext, SocketContextProvider, useSocketContext };
