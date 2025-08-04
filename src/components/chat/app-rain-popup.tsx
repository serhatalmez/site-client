import { Trans } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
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
import RainIllustration from "@/public/assets/chat/rain-illustration.png";

import AnimatedNumber from "../animated-number";
import { TurnstileComponent } from "../turnstile";
import { Button } from "../ui/button";

const RainPopup = () => {
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const timeLeftRef = useRef<HTMLParagraphElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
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
    const respone = await fetchInitialRain();
    if (respone.data && respone.data.data) {
      setRain(respone.data.data);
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
        const hours = Math.floor(difference / 1000 / 60 / 60);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        const totalMinutes = 60;
        const remainingMinutes = minutes + seconds / 60;
        const progress = (remainingMinutes / totalMinutes) * 100;

        let timeString;

        if (hours > 0) {
          timeString = `${hours < 10 ? "0" : ""}${hours}:${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
        } else {
          timeString = `${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
        }

        return {
          timeString,
          progress,
        };
      }

      return {
        timeString: "00:00",
        progress: 100,
      };
    };

    const timer = setInterval(() => {
      const time = calculateTimeLeft();

      if (timeLeftRef.current) {
        timeLeftRef.current.textContent = time.timeString;
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${time.progress}%`;
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [rain]);

  return (
    <div className="absolute top-14 z-20 flex w-full flex-col items-start rounded-lg bg-dark-2">
      <div className="relative h-14 w-full rounded-t-lg border-b-2 border-[#FFC107] bg-rain-popup-gold">
        <div className="absolute size-full overflow-hidden  rounded-t-lg">
          <Image
            src={RainDots}
            alt=""
            fill
            className="object-cover"
            draggable={false}
            loading="lazy"
          />
        </div>
        <div className="absolute bottom-2 left-1 size-full">
          <Image
            src={RainIllustration}
            alt=""
            className="w-36 [filter:drop-shadow(0px_0px_10px_rgba(255,210,30,0.4))]"
            draggable={false}
          />
        </div>
        <div className="flex size-full items-center justify-end gap-1 p-3 pl-2">
          <div className="flex items-center justify-start gap-1 rounded bg-white/30 px-3 py-2 font-semibold text-light-1 backdrop-blur-sm">
            <Coin />
            <AnimatedNumber
              value={rain.updatedPrize}
              className="!mx-0 !text-sm"
            />
          </div>
        </div>
      </div>
      <div className="flex w-full flex-col items-center justify-center gap-3 p-3 pb-3.5 transition-all">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-1 font-medium text-light-3">
            <Clock className="size-3.5" />
            <span className="text-xs font-semibold" ref={timeLeftRef}></span>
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

        {me && (
          <div className="flex w-full gap-3">
            <Button
              variant="secondary"
              className="w-full"
              size={"hug-sm"}
              onClick={() => {
                if (rainTipModal) {
                  rainTipModal.openModal();
                }
              }}
            >
              Tip Rain
            </Button>
            <Button
              className="w-full"
              size={"hug-sm"}
              onClick={handleJoinRain}
              disabled={!me || playerJoined}
            >
              {playerJoined ? "Joined" : "Join"}
            </Button>
          </div>
        )}
        {showCaptcha ? (
          <div className="flex w-full flex-col items-center justify-center">
            <div className="origin-center scale-[0.76]">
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
              <div className="flex w-full gap-3">
                <Button
                  variant="secondary"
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
                  className="w-full font-semibold"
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
      <span
        className="absolute bottom-0 h-[2px] w-full bg-primary"
        ref={progressBarRef}
      ></span>
    </div>
  );
};

export { RainPopup };
