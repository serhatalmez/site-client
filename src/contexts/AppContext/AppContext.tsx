"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { IAppContextProps } from "@/contexts/AppContext/types";

import { IUser } from "@/features/user/types";
import { getMe } from "@/features/user/domain";
import socket from "@/config/socket";

const AppContext = createContext<IAppContextProps>({
  me: null,
  showSidebar: false,
  setShowSidebar: () => {},
  setMe: () => {},
  logout: () => {},
});

const AppContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [me, setMe] = useState<IUser | null>(null);
  const [showSidebar, setShowSidebar] = useState<boolean>(false);

  const accessToken = localStorage.getItem("a_token");

  const logout = () => {
    if (typeof window === "undefined") return;

    localStorage.removeItem("a_token");
    localStorage.removeItem("r_token");
    setMe(null);
  };

  useEffect(() => {
    if (accessToken) {
      getMe().then(({ data }) => {
        setMe(data);
      });
    }
  }, [accessToken]);

  const handleNewBalance = ({ balance }: { balance: number }) => {
    if (me) {
      const updatedMe = { ...me };

      updatedMe.wallet.balance = balance;

      setMe(updatedMe);
    }
  };

  useEffect(() => {
    socket.on("user:notify:newBalance", handleNewBalance);

    return () => {
      socket.off("user:notify:newBalance");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AppContext.Provider
      value={{
        me,
        showSidebar,
        setShowSidebar,
        setMe,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

const useAppContext = () => {
  return useContext(AppContext) as Required<IAppContextProps>;
};

export { AppContext, AppContextProvider, useAppContext };
