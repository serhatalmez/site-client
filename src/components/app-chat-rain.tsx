import { useMutation } from "@tanstack/react-query";
import React, { useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { BetAnimatedNumber } from "@/components/bet-animated-number";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { joinRain } from "@/features/rain/domain";
import { useRainStore } from "@/features/rain/store";
import type { IRain } from "@/features/rain/types";
import { useModal } from "@/hooks/useModal";
import { useSocket } from "@/hooks/useSocket";

const ChatRain: React.FC = () => {
  const { me, getServerTime } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      getServerTime: state.getServerTime,
    })),
  );
  const timeLeftRef = useRef<HTMLParagraphElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [playerJoined, setPlayerJoined] = useState<boolean>(false);
  const rainTipModal = useModal(EModalType.RAIN_TIP);
  const rainInfoModal = useModal(EModalType.INFO_MODAL);
  const { rain, setRain } = useRainStore();

  const handleNewRain = (rainUpdate: IRain) => {
    setRain(rainUpdate);
  };

  const onJoinRain = useMutation({
    mutationFn: joinRain,
    mutationKey: ["JOIN_RAIN"],
  });

  const handleJoinRain = () => {
    onJoinRain.mutate();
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
      const difference = endDate.getTime() - getServerTime();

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
  }, [getServerTime, rain]);

  return (
    <div className="absolute left-3.5 top-12 z-20 flex h-20 w-[260px] items-center justify-between overflow-hidden rounded-lg border border-light-4 bg-dark-1 lg:-left-4">
      <div className="ml-2 flex items-center gap-2">
        <button
          className="relative flex items-center justify-center"
          aria-label="Rain Prize Pool Info"
          onClick={() => rainInfoModal.openModal({ type: "RAIN" })}
        >
          <Icons.Coin className="size-10" />
          <span className="absolute inset-0 flex items-center justify-center text-xl font-bold text-gray-b opacity-0 transition-opacity hover:opacity-70">
            ?
          </span>
        </button>
        <span className="flex flex-col">
          <span className="text-lg text-white">
            {" "}
            {rain.updatedPrize ? (
              <BetAnimatedNumber value={rain.updatedPrize} />
            ) : (
              "Waiting.."
            )}
          </span>
          <div className="-mt-1 flex items-center gap-1 text-xs text-foreground">
            <Icons.Clock className="size-3" />{" "}
            {rain.entries && rain.entries.length > 0 ? (
              <span className="font-semibold text-white">
                {rain.entries.length}
              </span>
            ) : (
              <span className="font-semibold text-white">0</span>
            )}{" "}
          </div>
        </span>
      </div>
      <div className="mr-2 flex items-center gap-2">
        <Button
          variant="secondary"
          className="size-8"
          onClick={rainTipModal.openModal}
          {...(!me && { disabled: true })}
        >
          <Icons.TipRain />
        </Button>
        <Button
          className="h-8 w-[60px]"
          onClick={handleJoinRain}
          {...(!me && { disabled: true })}
        >
          {playerJoined ? "Joined" : "Join"}
        </Button>
      </div>
      <span
        className="absolute bottom-0 h-[2px] w-full bg-primary"
        ref={progressBarRef}
      ></span>
    </div>
  );
};

export { ChatRain };
