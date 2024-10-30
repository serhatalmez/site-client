"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  IAppContextProps,
  INewBalance,
  INewXp,
} from "@/contexts/AppContext/types";

import { ISetSettings, IUser } from "@/features/user/types";

import {
  getMe,
  setSettings,
  logout as logoutDomain,
  affiliateUse,
  enableTwoFactor as enableTwoFactorDomain,
  verifyTwoFactor as verifyTwoFactorDomain,
  selfBan as selfBanDomain,
} from "@/features/user/domain";

import { isBrowser } from "@/utils/isBrowser";
import { Sounds } from "./constants";
import { useSocketContext } from "../SocketContext";
import { getServerInfo } from "@/features/server/domain";

const AppContext = createContext<IAppContextProps | undefined>(undefined);

const AppContextProvider = ({
  children,
  fontFamily,
}: {
  children: React.ReactNode;
  fontFamily: string;
}) => {
  const { socket } = useSocketContext();

  const [width, setWidth] = useState<number>(
    typeof window !== "undefined" ? window.innerWidth : 1920
  );

  const [me, setMe] = useState<IUser | null>(null);
  const [showSidebar, setShowSidebar] = useState<boolean>(false);
  const [isSiteLoading, setIsSiteLoading] = useState<boolean>(true);
  const [sounds, setSounds] = useState<Record<string, HTMLAudioElement>>({});
  const [volume, setVolume] = useState<number>(
    typeof window !== "undefined"
      ? parseFloat(localStorage.getItem("volume") || "1")
      : 1
  );
  const [serverTime, setServerTime] = useState(0);
  const [lastServerTimeRequest, setLastServerTimeRequest] = useState(0);

  const isStaff =
    (me?.role && ["ADMINISTRATOR", "MODERATOR", "OWNER"].includes(me.role)) ||
    false;

  const isOwner = me?.role === "OWNER";
  const isMobile = width < 1200;

  const handleWindowSizeChange = () => {
    setWidth(window.innerWidth);
  };

  useEffect(() => {
    window.addEventListener("resize", handleWindowSizeChange);
    return () => {
      window.removeEventListener("resize", handleWindowSizeChange);
    };
  }, []);

  useEffect(() => {
    for (const [key, value] of Object.entries(Sounds)) {
      if (!isBrowser()) return;

      const sound = new Audio(`assets/sound/${value}`);

      const initialVolume = parseFloat(localStorage.getItem("volume") || "1");

      sound.volume = initialVolume;

      setSounds((prev) => ({ ...prev, [key]: sound }));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("volume", volume.toString());

    for (const [, sound] of Object.entries(sounds)) {
      sound.volume = volume;
    }
  }, [volume, sounds]);

  const playSound = useCallback(
    (sound: keyof typeof Sounds) => {
      if (!sounds[sound]) return;

      const audio = new Audio(sounds[sound].src); // Create a new Audio instance
      audio.play(); // Play new instance
    },
    [sounds]
  );

  const setUserSettings = async (settings: ISetSettings) => {
    if (!me) return;

    const updatedUser = await setSettings(settings);

    setMe((prev) => ({
      ...prev,
      ...updatedUser.data,
    }));
  };

  const enableTwoFactor = async () => {
    if (!me) return;

    const { data } = await enableTwoFactorDomain();

    return data;
  };

  const verifyTwoFactor = async (otp: string) => {
    if (!me) return false;

    const { success } = await verifyTwoFactorDomain(otp);

    return success;
  };

  const selfBan = async (duration: number) => {
    await selfBanDomain(duration);
  };

  const useAffiliate = async (code: string) => {
    await affiliateUse(code);
  };

  const logout = () => {
    logoutDomain().then(() => {
      setMe(null);
    });
  };

  useEffect(() => {
    const fetchAndSetUser = async () => {
      const response = await getMe();

      if (response.success) {
        setMe(response.data);
      }
    };

    const synchronizeServerTime = async () => {
      const startRequestTime = Date.now();

      const response = await getServerInfo(Date.now());

      if (response.success) {
        const serverEpochTime = response.data.serverTime;

        const endRequestTime = Date.now();

        const roundTripLatency = (endRequestTime - startRequestTime) / 2;

        const timeDifference = serverEpochTime - Date.now() + roundTripLatency;

        setServerTime(Date.now() + timeDifference);
        setLastServerTimeRequest(Date.now());

        console.log(`Server time difference: ${timeDifference}`);
        console.log(`Current time on server: ${Date.now() + timeDifference}`);
        console.log(`Current time on client: ${Date.now()}`);
      }
    };

    const fetchAndSet = async () => {
      try {
        await fetchAndSetUser();
        await synchronizeServerTime();
      } catch (e) {
        console.log(e);
      } finally {
        setIsSiteLoading(false);
      }
    };

    fetchAndSet();
  }, []);

  useEffect(() => {
    const handleNewBalance = ({ balance, isWin }: INewBalance) => {
      if (me) {
        if (isWin) {
          playSound("WIN");
        }

        setMe((prev) => {
          if (prev === null) {
            return null;
          }

          return {
            ...prev,
            wallet: { ...prev.wallet, balance },
          };
        });
      }
    };

    const handleNewXp = ({
      xp,
      currentLevel,
      nextLevel,
      levelProgress,
    }: INewXp) => {
      if (me) {
        setMe((prev) => {
          if (prev === null) {
            return null;
          }

          return {
            ...prev,
            xp,
            currentLevel,
            nextLevel,
            levelProgress,
          };
        });
      }
    };

    socket.on("user:notify:newBalance", handleNewBalance);
    socket.on("user:notify:newXp", handleNewXp);

    return () => {
      socket.off("user:notify:newBalance");
      socket.off("user:notify:newXp");
    };
  }, [me, playSound, socket]);

  const getServerTime = () => {
    return serverTime + (Date.now() - lastServerTimeRequest);
  };

  return (
    <AppContext.Provider
      value={{
        me,
        showSidebar,
        isSiteLoading,
        setShowSidebar,
        fontFamily,
        isStaff,
        setUserSettings,
        enableTwoFactor,
        verifyTwoFactor,
        setMe,
        logout,
        useAffiliate,
        playSound,
        volume,
        setVolume,
        selfBan,
        isMobile,
        isOwner,
        getServerTime,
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
