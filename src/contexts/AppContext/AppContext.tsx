"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { IAppContextProps, INewBalance } from "@/contexts/AppContext/types";

import { ISetSettings, IUser } from "@/features/user/types";

import {
  getMe,
  setSettinngs,
  logout as logoutDomain,
  useAffiliate as useAffiliateDomain,
} from "@/features/user/domain";

import socket from "@/config/socket";

import { isBrowser } from "@/utils/isBrowser";

const AppContext = createContext<IAppContextProps>({
  me: null,
  showSidebar: false,
  isSiteLoading: true,
  setShowSidebar: () => {},
  setMe: () => {},
  setUserSettings: async () => {},
  logout: () => {},
  setAccessToken: () => {},
  useAffiliate: async () => {},
});

const AppContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [me, setMe] = useState<IUser | null>(null);
  const [showSidebar, setShowSidebar] = useState<boolean>(false);
  const [accessToken, setAccessToken] = useState<string | null>(
    isBrowser() ? localStorage.getItem("a_token") : null
  );
  const [isSiteLoading, setIsSiteLoading] = useState<boolean>(true);

  const setUserSettings = async (settings: ISetSettings) => {
    if (!me) return;

    const updatedUser = await setSettinngs(settings);

    setMe({
      ...updatedUser.data,
      wallet: me.wallet,
    });
  };

  const useAffiliate = async (code: string) => {
    await useAffiliateDomain(code);
  };

  const logout = () => {
    logoutDomain().then(() => {
      localStorage.removeItem("a_token");
      localStorage.removeItem("r_token");

      setMe(null);
    });
  };

  useEffect(() => {
    if (accessToken) {
      getMe().then(({ data }) => {
        setMe(data);

        setIsSiteLoading(false);
      });
    } else {
      setIsSiteLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    const handleNewBalance = ({ balance }: INewBalance) => {
      if (me) {
        setMe({ ...me, wallet: { ...me.wallet, balance } });
      }
    };

    // const handleKycRequired = ({ token }: { token: string }) => {

    //   toggleModal("KYC", "open");
    // };

    socket.on("user:notify:newBalance", handleNewBalance);
    // socket.on("user:kyc:required", handleKycRequired);

    return () => {
      socket.off("user:notify:newBalance");
      // socket.off("user:kyc:required");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [me]);

  return (
    <AppContext.Provider
      value={{
        me,
        showSidebar,
        isSiteLoading,
        setShowSidebar,
        setUserSettings,
        setMe,
        logout,
        setAccessToken,
        useAffiliate,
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
