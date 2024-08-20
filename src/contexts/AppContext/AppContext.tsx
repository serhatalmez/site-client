"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { IAppContextProps } from "@/contexts/AppContext/types";

import { IUser } from "@/features/user/types";
import { getMe } from "@/features/user/domain";

const AppContext = createContext<IAppContextProps>({
  me: null,
  showSidebar: false,
  setShowSidebar: () => {},
  setMe: () => {},
  logout: () => {},
  increaseUserBalance: () => {},
  decreaseUserBalance: () => {},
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

  const increaseUserBalance = (amount: number) => {
    if (me) {
      const updatedMe = { ...me };

      updatedMe.wallet.balance += amount;

      setMe(updatedMe);
    }
  };

  const decreaseUserBalance = (amount: number) => {
    if (me) {
      const updatedMe = { ...me };

      updatedMe.wallet.balance -= amount;

      setMe(updatedMe);
    }
  };

  useEffect(() => {
    if (accessToken) {
      getMe().then(({ data }) => {
        setMe(data);
      });
    }
  }, [accessToken]);

  return (
    <AppContext.Provider
      value={{
        me,
        showSidebar,
        setShowSidebar,
        setMe,
        logout,
        increaseUserBalance,
        decreaseUserBalance,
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
