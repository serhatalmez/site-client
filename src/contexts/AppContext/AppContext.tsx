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
import { Sounds } from "./constants";

const AppContext = createContext<IAppContextProps>({
  me: null,
  showSidebar: false,
  isSiteLoading: true,
  volume: 1,
  fontFamily: "",
  setShowSidebar: () => {},
  setMe: () => {},
  setUserSettings: async () => {},
  logout: () => {},
  setAccessToken: () => {},
  useAffiliate: async () => {},
  playSound: () => {},
  setVolume: () => {},
});

const AppContextProvider = ({
  children,
  fontFamily,
}: {
  children: React.ReactNode;
  fontFamily: string;
}) => {
  const [me, setMe] = useState<IUser | null>(null);
  const [showSidebar, setShowSidebar] = useState<boolean>(false);
  const [accessToken, setAccessToken] = useState<string | null>(
    isBrowser() ? localStorage.getItem("a_token") : null
  );
  const [isSiteLoading, setIsSiteLoading] = useState<boolean>(true);
  const [sounds, setSounds] = useState<Record<string, HTMLAudioElement>>({});
  const [volume, setVolume] = useState<number>(
    typeof window !== "undefined"
      ? parseFloat(localStorage.getItem("volume") || "1")
      : 1
  );

  useEffect(() => {
    for (const [key, value] of Object.entries(Sounds)) {
      if (!isBrowser()) return;

      const sound = new Audio(`assets/sound/${value}`);

      const initalVolume = parseFloat(localStorage.getItem("volume") || "1");

      sound.volume = initalVolume;

      setSounds((prev) => ({ ...prev, [key]: sound }));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("volume", volume.toString());

    for (const [, sound] of Object.entries(sounds)) {
      sound.volume = volume;
    }
  }, [volume, sounds]);

  const playSound = (sound: keyof typeof Sounds) => {
    if (!sounds[sound]) return;

    sounds[sound].play();
  };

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
    const handleNewBalance = ({ balance, isWin }: INewBalance) => {
      if (me) {
        if (isWin) {
          playSound("WIN");
        }

        setMe({ ...me, wallet: { ...me.wallet, balance } });
      }
    };

    socket.on("user:notify:newBalance", handleNewBalance);

    return () => {
      socket.off("user:notify:newBalance");
    };
  }, [me, playSound]);

  return (
    <AppContext.Provider
      value={{
        me,
        showSidebar,
        isSiteLoading,
        setShowSidebar,
        fontFamily,
        setUserSettings,
        setMe,
        logout,
        setAccessToken,
        useAffiliate,
        playSound,
        volume,
        setVolume,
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
