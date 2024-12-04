"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import type {
  ClosableTabs,
  IAppContextProps,
  INewBalance,
  INewXp,
} from "@/contexts/AppContext/types";
import { getServerInfo } from "@/features/server/domain";
import {
  affiliateUse,
  enableTwoFactor as enableTwoFactorDomain,
  getMe,
  logout as logoutDomain,
  selfBan as selfBanDomain,
  setSettings,
  verifyTwoFactor as verifyTwoFactorDomain,
} from "@/features/user/domain";
import type { ISetSettings, IUser } from "@/features/user/types";
import { isBrowser } from "@/utils/is-browser";

import { useSocketContext } from "../SocketContext";
import { Sounds } from "./constants";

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
    typeof window !== "undefined" ? window.innerWidth : 1920,
  );

  const [me, setMe] = useState<IUser | null>(null);
  const [isSiteLoading, setIsSiteLoading] = useState<boolean>(true);
  const [sounds, setSounds] = useState<Record<string, HTMLAudioElement>>({});
  const [volume, setVolume] = useState<number>(
    typeof window !== "undefined"
      ? parseFloat(localStorage.getItem("volume") || "1")
      : 1,
  );
  const [serverTime, setServerTime] = useState(0);
  const [lastServerTimeRequest, setLastServerTimeRequest] = useState(0);
  const [tabsState, setTabsState] = useState<Record<ClosableTabs, boolean>>({
    chat: true,
    sidebar: true,
    plinkoHistory: false,
  });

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

    if (!isBrowser()) return;
    const tabsState = JSON.parse(localStorage.getItem("tabs_state") || "{}");
    if (tabsState) {
      setTabsState(tabsState);
    } else {
      localStorage.setItem("tabs_state", JSON.stringify(tabsState));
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
      audio.volume = volume;
      audio.play(); // Play new instance
    },
    [sounds, volume],
  );

  const setTabsStateLocal = (tab: ClosableTabs, state: boolean) => {
    setTabsState((prev) => {
      const newState = { ...prev, [tab]: state };
      localStorage.setItem("tabs_state", JSON.stringify(newState));
      return newState;
    });
  };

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
    return await affiliateUse(code);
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
      }
    };

    const fetchAndSet = async () => {
      try {
        await fetchAndSetUser();
        await synchronizeServerTime();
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
        isSiteLoading,
        fontFamily,
        isStaff,
        tabsState,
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
        setTabsState: setTabsStateLocal,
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
