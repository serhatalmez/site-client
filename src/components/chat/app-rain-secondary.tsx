import { Trans } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import { Circle } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { fetchInitialRain, joinRain } from "@/features/rain/domain";
import { useRainStore } from "@/features/rain/store";
import type { IRain } from "@/features/rain/types";
import { useModal } from "@/hooks/useModal";
import { useSocket } from "@/hooks/useSocket";
import { useTurnstile } from "@/hooks/useTurnstile";
import Clock from "@/icons/clock.svg";
import Coin from "@/icons/coin.svg";
import User from "@/icons/user.svg";
import RainDots from "@/public/assets/chat/rain-dots.png";

import { settings } from "@/utils/settings";
import AnimatedNumber from "../animated-number";
import { ConfigurableSnow } from "../snow-assets";
import { TurnstileComponent } from "../turnstile";
import { Button } from "../ui/button";

const RainPopupSecondary = () => {
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const timeLeftRef = useRef<HTMLParagraphElement>(null);
  const [playerJoined, setPlayerJoined] = useState<boolean>(false);
  const [showCaptcha, setShowCaptcha] = useState<boolean>(false);
  const rainTipModal = useModal(EModalType.RAIN_TIP);
  const { rain, setRain } = useRainStore();
  const { token, isLoading, error, reset, setToken, setError } = useTurnstile();

  const handleNewRain = (rainUpdate: IRain) => {
    setRain(rainUpdate);
  };

  const onJoinRain = useMutation({
    mutationFn: joinRain,
    mutationKey: ["JOIN_RAIN"],
    onSuccess: () => {
      setShowCaptcha(false);
      reset();
    },
    onError: () => {
      setShowCaptcha(false);
      reset();
    },
  });

  const handleInitRain = async () => {
    try {
      const respone = await fetchInitialRain();
      if (respone.data && respone.data.data) {
        setRain(respone.data.data);
      }
    } catch (error) {
      // console.error("Failed to fetch initial rain:", error);
    }
  };

  useEffect(() => {
    if (rain.updatedPrize === 0) {
      handleInitRain();
    }
  }, [rain]);

  const handleJoinRain = () => {
    if (!me) return;
    if (playerJoined) return;

    setShowCaptcha(true);
    reset();
  };

  const handleCaptchaSuccess: (captchaToken: string) => void = (
    captchaToken: string,
  ) => {
    setToken(captchaToken);
    onJoinRain.mutate(captchaToken);
  };

  useSocket({
    event: "chat:rain:update",
    handler: handleNewRain,
  });

  useSocket({
    emit: "chat:rain:getLastInfo",
  });

  useEffect(() => {
    if (rain.entries && rain.entries.length > 0 && !playerJoined && me) {
      if (rain.entries.includes(me.id)) {
        setPlayerJoined(true);
      }
    } else {
      setPlayerJoined(false);
    }
  }, [me, rain]);

  useEffect(() => {
    // i wanna show like 40m 10s like this

    const calculateTimeLeft = () => {
      const endDate = new Date(rain.updatedTimer);
      const difference = endDate.getTime() - new Date().getTime();

      if (difference > 0) {
        const hours = Math.floor(difference / 1000 / 60 / 60);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        const totalMinutes = 60;
        const remainingMinutes = minutes + seconds / 60;
        const progress = (remainingMinutes / totalMinutes) * 100;

        let timeString;

        if (hours > 0) {
          timeString = `${hours < 10 ? "0" : ""}${hours}m ${minutes < 10 ? "0" : ""}${minutes}s`;
        } else {
          timeString = `${minutes < 10 ? "0" : ""}${minutes}m ${seconds < 10 ? "0" : ""}${seconds}s`;
        }

        return {
          timeString,
          progress,
        };
      }

      return {
        timeString: "00m 00s",
        progress: 100,
      };
    };

    const timer = setInterval(() => {
      const time = calculateTimeLeft();

      if (timeLeftRef.current) {
        timeLeftRef.current.textContent = `${time.timeString}`;
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [rain]);

  return (
    // box-shadow: 2px 0px 0px 0px #F33235 inset;
    <div className="absolute top-14 z-20 flex w-full flex-col items-start border-light-2 bg-[#0A0D12] shadow-[2px_0px_0px_0px_#F33235_inset] bg-[linear-gradient(0deg,_rgba(243,_50,_53,_0.15)_20%,_rgba(152,_158,_167,_0.1)_90.44%)]">
      {settings.eventMode === "xmas" && (
        <ConfigurableSnow
          variant="3" // center
          size="small"
          className="absolute !w-24 top-1 right-4 z-50 -translate-y-1/2"
        />
      )}
      <div className="relative flex w-full items-start px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="font-bungee text-xl leading-tight text-light-1">
            Rain
          </span>
          <div className="flex items-center justify-start gap-1 font-medium text-primary">
            <User className="size-4" />
            {rain.entries && rain.entries.length > 0 ? (
              <span className="text-xs font-medium">{rain.entries.length}</span>
            ) : (
              <span className="text-xs font-medium">0</span>
            )}
          </div>
        </div>
        <div className="flex w-full items-end flex-col">
          <div className="flex items-center gap-1 font-medium text-light-3">
            <Clock className="size-3.5 text-primary" />
            <span className="text-xs text-primary" ref={timeLeftRef}></span>
          </div>
          <div className="flex items-center justify-start gap-1 font-medium text-primary">
            <Coin />
            <AnimatedNumber
              value={rain.updatedPrize}
              className="!mx-0 !text-sm"
            />
          </div>
        </div>
      </div>
      <div className="flex w-full flex-col items-center justify-center gap-3 p-1 px-3 pb-1.5 transition-all">
        {showCaptcha ? (
          <div className="flex w-full flex-col items-center justify-center">
            <div className="origin-center scale-[0.85]">
              <TurnstileComponent
                onSuccess={handleCaptchaSuccess}
                onError={() => {
                  setShowCaptcha(false);
                  reset();
                }}
                theme="dark"
                size="flexible"
              />
            </div>
          </div>
        ) : (
          <>
            {me && (
              <div className="flex w-full gap-1.5">
                <Button
                  variant="ghost"
                  size={"sm"}
                  className="w-full text-white"
                  onClick={() => {
                    if (rainTipModal) {
                      rainTipModal.openModal();
                    }
                  }}
                >
                  <Trans id="chat.rain.tip">Tip Rain</Trans>
                </Button>
                <Button
                  className="w-full"
                  variant={"flat"}
                  size={"sm"}
                  onClick={handleJoinRain}
                  disabled={!me || playerJoined}
                >
                  {playerJoined ? (
                    <Trans id="chat.rain.joined">Joined</Trans>
                  ) : (
                    <Trans id="chat.rain.join">Join</Trans>
                  )}
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export { RainPopupSecondary };

