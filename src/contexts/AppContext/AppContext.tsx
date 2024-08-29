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
  openedModals: {},
  isSiteLoading: true,
  sumsubToken: null,
  affiliateCode: null,
  setAffiliateCode: () => {},
  setShowSidebar: () => {},
  setMe: () => {},
  setUserSettings: async () => {},
  logout: () => {},
  setAccessToken: () => {},
  toggleModal: () => {},
  modalData: null,
  setModalData: () => {},
  useAffiliate: async () => {},
});

const AppContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [me, setMe] = useState<IUser | null>(null);
  const [showSidebar, setShowSidebar] = useState<boolean>(false);
  const [accessToken, setAccessToken] = useState<string | null>(
    isBrowser() ? localStorage.getItem("a_token") : null
  );
  const [openedModals, setOpenedModals] = useState<Record<string, boolean>>({});
  const [isSiteLoading, setIsSiteLoading] = useState<boolean>(true);
  const [sumsubToken, setSumsubToken] = useState<string | null>(null);
  const [modalData, setModalData] = useState<any>(null);
  const [affiliateCode, setAffiliateCode] = useState<string | null>(null);

  const setUserSettings = async (settings: ISetSettings) => {
    if (!me) return;

    const updatedUser = await setSettinngs(settings);

    setMe({
      ...updatedUser.data,
      wallet: me.wallet,
    });
  };

  const toggleModal = (name: string, action?: "open" | "close", data?: any) => {
    const currentModal = openedModals[name] === true;

    setModalData(data);

    if (action === "open") {
      setOpenedModals({
        ...openedModals,
        [name]: true,
      });
    } else if (action === "close") {
      setModalData(null);
      setOpenedModals({
        ...openedModals,
        [name]: false,
      });
    } else {
      setOpenedModals({
        ...openedModals,
        [name]: !currentModal,
      });
    }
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

    const handleKycRequired = ({ token }: { token: string }) => {
      setSumsubToken(token);
      toggleModal("KYC", "open");
    };

    socket.on("user:notify:newBalance", handleNewBalance);
    socket.on("user:kyc:required", handleKycRequired);

    return () => {
      socket.off("user:notify:newBalance");
      socket.off("user:kyc:required");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [me]);

  return (
    <AppContext.Provider
      value={{
        me,
        showSidebar,
        openedModals,
        isSiteLoading,
        sumsubToken,
        affiliateCode,
        setAffiliateCode,
        setShowSidebar,
        setUserSettings,
        setMe,
        logout,
        setAccessToken,
        toggleModal,
        modalData,
        setModalData,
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
