import Image from "next/image";
import React, { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import type { EventData } from "@/features/modal/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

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
    <div
      className={twMerge(
        "relative flex flex-col justify-between gap-3 overflow-hidden rounded-lg border border-sidebar-lb bg-sidebar p-3 shadow-lg",
        eventData.color && `border-${eventData.color}`,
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
        <p className="mt-2 text-xs text-white/50">{eventData.description}</p>
      </div>

      <div className="flex flex-col gap-2">
        {eventData.endDate && (
          <div className="flex items-center gap-2 text-sm font-medium text-white">
            <Icons.Clock className="size-3.5 shrink-0" />
            <span>
              {formatNumber(timeLeft.days)}:{formatNumber(timeLeft.hours)}:
              {formatNumber(timeLeft.minutes)}:{formatNumber(timeLeft.seconds)}
            </span>
          </div>
        )}
        <Button
          variant="default"
          className={twMerge(
            "h-8 font-semibold w-fit rounded-md text-sm bg-sidebar-lb shadow-[0px_3px_0px_#378949] hover:bg-sidebar-lb",
            eventData.color === "sidebar-raffle" &&
              "bg-sidebar-raffle shadow-[0px_3px_0px_#892324] hover:bg-sidebar-raffle",
          )}
          onClick={() => openModal(eventData)}
        >
          Learn More
        </Button>
      </div>

      <div
        className={twMerge(
          "absolute left-0 bottom-0 h-8 w-full blur-xl opacity-25",
          eventData.color && `bg-${eventData.color}`,
        )}
      />

      <div className="absolute -bottom-9 -right-6 size-32">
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

export { EventCard };
