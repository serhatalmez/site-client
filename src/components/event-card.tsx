import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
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
  // textIcon: ReactElement;
  route: string;
}

const EventCard = (eventData: EventCardProps) => {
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
        "relative flex flex-col justify-between gap-3 overflow-hidden rounded-lg cursor-auto bg-sidebar hover:bg-gray-main p-3 transition-all duration-200",
      )}
      style={{
        border: `1px solid ${color}80`,
      }}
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
        <p className="mt-2 text-xs text-white/50">{description}</p>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm font-medium text-white/50">
          {endDate ? (
            <Icons.Clock className="size-3.5 shrink-0" />
          ) : (
            <Loader2 className="size-3.5 animate-spin" />
          )}
          <span ref={timeLeftRef}>{"00:00:00:00"}</span>
        </div>
        <Button
          variant="default"
          className="h-8 w-fit rounded-md text-sm font-semibold shadow-none hover:bg-current"
          style={{
            backgroundColor: color,
          }}
          onClick={() => router.push(route)}
        >
          View Event
        </Button>
      </div>

      <div
        className="absolute bottom-0 left-0 h-8 w-full opacity-25 blur-xl"
        style={{
          backgroundColor: color,
        }}
      />

      <div className="absolute -bottom-9 -right-6 size-32">
        <Image
          src={icon}
          alt={title}
          fill
          className="object-cover"
          unoptimized
        />
      </div>
    </div>
  );
};

export { EventCard };
