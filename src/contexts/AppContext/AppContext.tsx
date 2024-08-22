"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { IAppContextProps, INewBalance } from "@/contexts/AppContext/types";

import { IUser } from "@/features/user/types";
import { getMe } from "@/features/user/domain";
import socket from "@/config/socket";
import { isBrowser } from "@/utils/isBrowser";

const AppContext = createContext<IAppContextProps>({
  me: null,
  showSidebar: false,
  setShowSidebar: () => {},
  setMe: () => {},
  logout: () => {},
  setAccessToken: () => {},
});

const AppContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [me, setMe] = useState<IUser | null>(null);
  const [showSidebar, setShowSidebar] = useState<boolean>(false);
  const [accessToken, setAccessToken] = useState<string | null>(
    isBrowser() ? localStorage.getItem("a_token") : null
  );

  const logout = () => {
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

  useEffect(() => {
    const handleNewBalance = ({ balance }: INewBalance) => {
      if (me) {
        setMe({ ...me, wallet: { ...me.wallet, balance } });
      }
    };

    socket.on("user:notify:newBalance", handleNewBalance);

    return () => {
      socket.off("user:notify:newBalance");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [me]);

  return (
    <AppContext.Provider
      value={{
        me,
        showSidebar,
        setShowSidebar,
        setMe,
        logout,
        setAccessToken,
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
