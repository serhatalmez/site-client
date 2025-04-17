import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { calculateTimeLeft } from "@/utils/time-formatter";

interface EventCardProps {
  title: string;
  description: string;
  endDate: string;
  color: string;
  icon: string;
  fontColor?: string;
  route: string;
}

const EventCard = (eventData: EventCardProps) => {
  const router = useRouter();

  const { endDate, title, description, color, icon, route, fontColor } =
    eventData;

  const timeLeftRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const updateTimeLeft = () => {
      const timeLeft = calculateTimeLeft(endDate);
      if (timeLeftRef.current) {
        timeLeftRef.current.textContent = timeLeft;
      }
    };

    updateTimeLeft();
    const timer = setInterval(updateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [endDate]);
  return (
    <div
      className={cn(
        `flex overflow-hidden rounded-md hover:brightness-[1.2] min-w-[225px] w-full h-[192px] p-[1px]`,
      )}
      style={{
        background: `linear-gradient(to top, ${color}00, ${color}00 60%, ${color}00 100%)`,
        transition: "all 0.16s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.background =
          `linear-gradient(to top, ${color}, ${color} 60%, ${color}00 100%)`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.background =
          `linear-gradient(to top, ${color}00, ${color}00 60%, ${color}00 100%)`;
      }}
    >
      <div
        className={cn(
          `relative flex flex-col w-full justify-between gap-3 overflow-hidden
        cursor-auto px-4 py-5 transition-all duration-200 
        before:absolute before:inset-0 before:bg-gradient-to-b before:from-dark-1 
        before:to-transparent before:h-[25%] before:z-10 before:pointer-events-none rounded-md bg-dark-3`,
        )}
      >
        <div className="z-20 -mt-1 flex flex-col items-start">
          <p className="items-center truncate text-left text-sm font-semibold text-light-1">
            {title}
          </p>
          <p className="mt-2.5 text-xs leading-relaxed text-light-2">
            {description}
          </p>
        </div>
        <div className="absolute bottom-[70px] items-center gap-1.5 text-xs font-medium text-yellow-2">
          <div className="flex items-center gap-1.5 text-xs font-medium text-yellow-2">
            {endDate ? (
              <Image
                src="/icons/clock.svg"
                alt="Clock Icon"
                width={14}
                height={14}
                className="shrink-0"
              />
            ) : (
              <Loader2 className="size-3.5 animate-spin" />
            )}
            <span ref={timeLeftRef}>{"00:00:00:00"}</span>
          </div>
        </div>
        <div className="relative flex w-full items-center justify-center">
          <Button
            variant="ghost"
            className="rounded-1 h-[32px] w-full py-0 text-sm font-semibold !shadow-none hover:bg-current"
            style={{
              backgroundColor: color,
              color: fontColor || "inherit",
              borderTop: "2px solid rgba(255, 255, 255, 0.12)",
              borderRight: "1px solid rgba(255, 255, 255, 0.12)",
              borderBottom: "2px solid rgba(255, 255, 255, 0)",
              borderLeft: "1px solid rgba(255, 255, 255, 0)",
            }}
            onClick={() => router.push(route)}
          >
            View Event
          </Button>
        </div>

        <div
          className="absolute bottom-0 left-0 size-full"
          style={{
            background: `linear-gradient(to top, ${color}40 15%, ${color}00 95%)`,
          }}
        />

        <div className="absolute bottom-[-50px] right-[-30px] scale-[.55]">
          <Image
            src={icon}
            alt={title}
            width={130}
            height={130}
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
};
export { EventCard };
