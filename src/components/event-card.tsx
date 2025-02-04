import React, { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/contexts/ModalContext";
import type { EventData } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { settings } from "@/utils/settings";

interface EventCardProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  eventData: EventData;
}

const calculateTimeLeft = (endDate: string) => {
  const end = new Date(endDate).getTime();
  const now = new Date().getTime();
  const difference = end - now;

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((difference % (1000 * 60)) / 1000),
  };
};

const formatNumber = (num: number): string => {
  return num < 10 ? `0${num}` : `${num}`;
};

const EventCard = ({ eventData }: EventCardProps) => {
  const [timeLeft, setTimeLeft] = useState(
    calculateTimeLeft(eventData.endDate),
  );

  const { openModal } = useModal(EModalType.EVENT);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(eventData.endDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [eventData.endDate]);

  return (
    <div className="relative flex flex-col justify-between gap-2 overflow-hidden rounded-lg border border-yellow-500/20 bg-sidebar/40 p-3 shadow-lg">
      <div>
        <h3 className="truncate text-base font-semibold text-white text-left">
          {eventData.title}
        </h3>
        <p className="mt-2 text-sm text-foreground text-white/80">
          {eventData.description}
        </p>
      </div>

      <div className="flex items-center justify-between">
        {eventData.endDate && (
          <div className="flex items-center gap-2 text-[14px] text-white">
            <Icons.Clock className="size-3 shrink-0" />
            <span>
              {formatNumber(timeLeft.days)}:{formatNumber(timeLeft.hours)}:
              {formatNumber(timeLeft.minutes)}:{formatNumber(timeLeft.seconds)}
            </span>
          </div>
        )}
        <Button
          variant="default"
          className="h-7"
          onClick={() => openModal(eventData)}
          size={"sm"}
        >
          Learn More
        </Button>
      </div>

      <Icons.Coin className="absolute -bottom-10 -right-5 z-0 size-28 opacity-20" />
      <div className="absolute left-1 top-24 h-7 w-60 bg-[radial-gradient(50%_50%_at_50%_50%,_rgba(245,_190,_57,_0.24)_0%,_rgba(245,_190,_57,_0.24)_100%)] blur-[25.75px]" />
    </div>
  );
};

export { EventCard };
