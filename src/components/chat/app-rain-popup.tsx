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
import InfoFilled from "@/icons/info_filled.svg";
import TipRain from "@/icons/tip-rain.svg";
import User from "@/icons/user.svg";
import RainDots from "@/public/assets/chat/rain-dots.png";
import { settings } from "@/utils/settings";
import AnimatedNumber from "../animated-number";
import { CoinDisplayer } from "../coin-displayer";
import { ConfigurableSnow } from "../snow-assets";
import { TurnstileComponent } from "../turnstile";
import { Button } from "../ui/button";

const RainPopup = () => {
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );
  const { openModal } = useModal(EModalType.INFO_MODAL);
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
        timeLeftRef.current.style.width = `${time.progress}%`;
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [rain]);

  const handleRainPopupClick = () => {
    openModal({
      type: "RAIN",
    });
  };

  return (
    <div className="absolute top-5 z-20 flex w-full flex-col items-center border-light-2 overflow-hidden rounded-lg pl-4 pr-3.5 py-3 bg-dark-1">
      {/* Timer progress bar */}
      <div className="absolute bottom-0 flex items-start w-full h-px bg-light-4 rounded-4xl">
        <div
          ref={timeLeftRef}
          className="h-full bg-green-5 rounded-4xl transition-all duration-500"
        ></div>
      </div>
      <div className="relative flex w-full items-center justify-between">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <InfoFilled
              className="size-[12px] text-light-2 cursor-pointer"
              onClick={handleRainPopupClick}
            />
            <span className="font-semibold text-xs text-light-2">RAIN</span>
          </div>
          <CoinDisplayer amount={rain.updatedPrize} animate />
        </div>
        {me ? (
          <div className="flex gap-1.5">
            <Button
              variant="ghost"
              className="!h-8"
              size={"sm-icon"}
              onClick={() => {
                if (rainTipModal) {
                  rainTipModal.openModal();
                }
              }}
            >
              <TipRain className="size-4" />
            </Button>
            <Button
              variant={"green"}
              size={"sm"}
              className="!px-4 !h-8"
              onClick={handleJoinRain}
              disabled={playerJoined}
              needsAuth
            >
              {playerJoined ? (
                <Trans id="chat.rain.joined">Joined</Trans>
              ) : (
                <Trans id="chat.rain.join">Join</Trans>
              )}
            </Button>
          </div>
        ) : (
          <div>&nbsp;</div>
        )}
      </div>
      {showCaptcha && (
        <div className="flex w-full flex-col items-center justify-center gap-3 p-1 px-3 pb-1.5 transition-all">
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
        </div>
      )}
    </div>
  );
};

export { RainPopup };

