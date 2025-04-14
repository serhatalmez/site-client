import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef } from "react";

import { Icons } from "@/constants/icons";
import { cn } from "@/lib/utils";
import { calculateTimeLeft } from "@/utils/time-formatter";

interface EventCardProps {
  title: string;
  description: string;
  endDate: string;
  link: string;
  items: { [key: string]: string };
  color: string;
  icon: string;
  route: string;
}

const EventCardSimplified = (eventData: EventCardProps) => {
  const router = useRouter();

  const { endDate, title, description, color, icon, route, link, items } =
    eventData;

  const timeLeftRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const timeLeft = calculateTimeLeft(endDate);
      if (timeLeftRef.current) {
        timeLeftRef.current.textContent = timeLeft;
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [endDate]);

  return (
    <div
      className={cn(
        "relative w-full h-[78px] flex flex-col justify-between gap-3 overflow-hidden rounded-lg bg-sidebar hover:bg-gray-main p-3 transition-all duration-200",
      )}
      style={{
        border: `1px solid ${color}80`,
      }}
      onClick={() =>
        router.push(
          route +
            (title === "Weekly Leaderboard" ? "?tab=weekly" : "?tab=raffle"),
        )
      }
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.border = `1px solid ${color}`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.border = `1px solid ${color}80`;
      }}
    >
      <div>
        <h3 className="flex items-center gap-2 truncate text-left text-sm font-semibold text-white">
          {title === "Weekly Leaderboard" ? (
            <Icons.Leaderboard
              className="size-3.5 shrink-0"
              style={{
                color: color,
              }}
            />
          ) : (
            <Icons.TicketYellow
              className="size-3.5 shrink-0"
              style={{
                color: color,
              }}
            />
          )}
          {title}
        </h3>
      </div>
      <div>
        <div className="flex flex-col gap-2 truncate text-left">
          <div className="flex items-center gap-2 text-sm font-medium text-white/50">
            {/* <Icons.Clock className="size-3.5 shrink-0" /> */}

            {endDate ? (
              <Icons.Clock className="size-3.5 shrink-0" />
            ) : (
              <Loader2 className="size-3.5 animate-spin" />
            )}
            <span ref={timeLeftRef}>{"00:00:00:00"}</span>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 h-8 w-full opacity-25 blur-xl"
        style={{
          backgroundColor: color,
        }}
      />

      <div className="absolute -bottom-9 -right-9 size-28 opacity-50">
        <Image
          src={icon}
          alt={title}
          width={150}
          height={150}
          className="object-cover"
          unoptimized
        />
      </div>
    </div>
  );
};

export { EventCardSimplified };
