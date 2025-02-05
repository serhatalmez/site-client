import { Loader2 } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

import { Icons } from "@/constants/icons";
import type { EventData } from "@/features/modal/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { cn } from "@/lib/utils";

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

const EventCardSimplified = ({ eventData }: EventCardProps) => {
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
    <div
      className={cn(
        "relative flex flex-col justify-between gap-3 overflow-hidden rounded-lg border border-sidebar-raffle/50 bg-sidebar hover:bg-gray-main p-3 transition-all duration-200",
        eventData.color &&
          `border-${eventData.color}/50 hover:border-${eventData.color}`,
      )}
    >
      <div>
        <h3 className="flex items-center gap-2 truncate text-left text-sm font-semibold text-white">
          {eventData.color === "sidebar-raffle" ? (
            <Icons.TicketYellow className="size-3.5 shrink-0 text-sidebar-raffle" />
          ) : (
            <Icons.Leaderboard className="size-3.5 shrink-0 text-sidebar-lb" />
          )}
          {eventData.title}
        </h3>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm font-medium text-white/50">
          {eventData.endDate ? (
            <Icons.Clock className="size-3.5 shrink-0" />
          ) : (
            <Loader2 className="size-3.5 animate-spin" />
          )}
          <span>
            {eventData.endDate && (
              <>
                {formatNumber(timeLeft.days)}:{formatNumber(timeLeft.hours)}:
                {formatNumber(timeLeft.minutes)}:
                {formatNumber(timeLeft.seconds)}
              </>
            )}
          </span>
        </div>
      </div>

      <div
        className={twMerge(
          "absolute left-0 bottom-0 h-8 w-full blur-xl opacity-25",
          eventData.color && `bg-${eventData.color}`,
        )}
      />

      <div className="absolute -bottom-9 -right-9 size-28 opacity-50">
        <Image
          src={eventData.icon}
          alt={eventData.title}
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
};

export { EventCardSimplified };
