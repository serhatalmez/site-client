"use client";

import { createContext, useContext } from "react";
import { io } from "socket.io-client";

import type { ISocketContextProps } from "@/contexts/SocketContext/types";
import { isBrowser } from "@/utils/is-browser";

const SocketContext = createContext<ISocketContextProps | null>(null);

const SocketContextProvider = ({ children }: { children: React.ReactNode }) => {
  const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL as string, {
    withCredentials: true,
    autoConnect: !!isBrowser(),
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
