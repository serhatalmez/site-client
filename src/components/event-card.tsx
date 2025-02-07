import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import type { EventData } from "@/features/modal/types";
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

const EventCard = ({ eventData }: EventCardProps) => {
  const [timeLeft, setTimeLeft] = useState(
    calculateTimeLeft(eventData.endDate),
  );

  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(eventData.endDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [eventData.endDate]);

  return (
    <div
      className={cn(
        "relative flex flex-col justify-between gap-3 overflow-hidden rounded-lg cursor-auto bg-sidebar hover:bg-gray-main p-3 transition-all duration-200",
      )}
      style={{
        border: `1px solid ${eventData.color}80`,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.border =
          `1px solid ${eventData.color}`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.border =
          `1px solid ${eventData.color}80`;
      }}
    >
      <div>
        <h3 className="flex items-center gap-2 truncate text-left text-sm font-semibold text-white">
          {eventData.title === "Weekly Leaderboard" ? (
            <Icons.Leaderboard
              className="size-3.5 shrink-0"
              style={{
                color: eventData.color,
              }}
            />
          ) : (
            <Icons.TicketYellow
              className="size-3.5 shrink-0"
              style={{
                color: eventData.color,
              }}
            />
          )}
          {eventData.title}
        </h3>
        <p className="mt-2 text-xs text-white/50">{eventData.description}</p>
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
        <Button
          variant="default"
          className="h-8 w-fit rounded-md text-sm font-semibold shadow-none hover:bg-current"
          style={{
            backgroundColor: eventData.color,
          }}
          onClick={() => router.push(eventData.route)}
        >
          View Event
        </Button>
      </div>

      <div
        className="absolute bottom-0 left-0 h-8 w-full opacity-25 blur-xl"
        style={{
          backgroundColor: eventData.color,
        }}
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
