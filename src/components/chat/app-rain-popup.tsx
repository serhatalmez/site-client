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

const RainPopup = () => {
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
    const calculateTimeLeft = () => {
      const endDate = new Date(rain.updatedTimer);
      const difference = endDate.getTime() - new Date().getTime();

      if (difference > 0) {
        const days = Math.floor(difference / 1000 / 60 / 60 / 24);
        const hours = Math.floor(difference / 1000 / 60 / 60);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        const totalMinutes = 60;
        const remainingMinutes = minutes + seconds / 60;
        const progress = (remainingMinutes / totalMinutes) * 100;

        let timeString;
        if (days > 0) {
          timeString = `${days < 10 ? "0" : ""}${days}d ${hours < 10 ? "0" : ""}${hours}h`;
        } else {
          timeString = `${hours < 10 ? "0" : ""}${hours}h ${minutes < 10 ? "0" : ""}${minutes}m`;
        }

        return {
          timeString,
          progress,
        };
      }

      return {
        timeString: "00d 00m",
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
    <div className="absolute top-14 z-20 flex w-full flex-col items-start rounded-lg border-light-2 bg-dark-2">
      {settings.eventMode === "xmas" && (
        <ConfigurableSnow
          variant="3" // center
          size="small"
          className="absolute right-4 top-1 z-50 !w-24 -translate-y-1/2"
        />
      )}
      <div className="relative flex h-14 w-full items-center justify-between rounded-t-lg border-b-2 border-[#FFC107] bg-rain-popup-gold px-3 py-2 ">
        <div className="absolute size-full overflow-hidden rounded-t-lg">
          <Image
            src={RainDots}
            alt=""
            fill
            className="object-cover opacity-35"
            draggable={false}
            loading="lazy"
          />
        </div>
        <div className="flex flex-col items-start justify-center">
          <span className="font-bungee text-2xl leading-tight text-light-1">
            RAIN
          </span>
          <div className="flex items-center justify-start gap-1">
            <Circle className="size-1.5 fill-primary text-primary" />
            <span className="font-bungee text-xs text-primary">LIVE</span>
          </div>
        </div>
        <div className="flex items-center justify-start gap-1 rounded-md bg-white/30 px-3 py-1.5 font-medium text-light-1 backdrop-blur-md">
          <Coin />
          <AnimatedNumber
            value={rain.updatedPrize}
            className="!mx-0 !text-sm"
          />
        </div>
      </div>
      <div className="flex w-full flex-col items-center justify-center gap-3 p-3 pb-3.5 transition-all">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-1 font-medium text-light-3">
            <Clock className="size-3.5 text-primary" />
            <span className="text-xs text-primary" ref={timeLeftRef}></span>
          </div>
          <div className="flex items-center gap-1 font-medium text-light-3">
            <User className="size-4" />
            {rain.entries && rain.entries.length > 0 ? (
              <span className="text-xs font-medium">{rain.entries.length}</span>
            ) : (
              <span className="text-xs font-medium">0</span>
            )}
          </div>
        </div>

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
                  variant="secondary"
                  size={"sm"}
                  className="w-full"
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

export { RainPopup };

