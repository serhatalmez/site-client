import { Trans } from "@lingui/react/macro";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import Clock from "@/icons/clock.svg";
import { cn } from "@/lib/utils";
// import { calculateTimeLeft } from "@/utils/time-formatter";

interface EventCardProps {
  title: string | React.ReactNode;
  description: string | React.ReactNode;
  endDate: string;
  icon: string;
  route: string;
  color: string;
  buttonVariant?: "green" | "red";
}

const EventCard = (eventData: EventCardProps) => {
  const router = useRouter();

  const { endDate, title, description, color, icon, route, buttonVariant } =
    eventData;

  const timeLeftRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const updateTimeLeft = () => {
      // const timeLeft = calculateTimeLeft(endDate);
      // if (timeLeftRef.current) {
      //   timeLeftRef.current.textContent = timeLeft;
      // }
    };

    updateTimeLeft();
    const timer = setInterval(updateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [endDate]);

  return (
    <div
      className={cn(
        `flex overflow-hidden rounded-md hover:brightness-[1.2] min-w-[226px] w-full h-[192px] p-[1px]`, // this has to be rounded-md for border effect to work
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
        cursor-auto px-5 py-5 transition-all duration-200 
        before:absolute before:inset-0 before:bg-gradient-to-b before:from-dark-1 
        before:to-transparent before:h-[25%] before:z-10 before:pointer-events-none rounded bg-dark-3`,
        )}
      >
        <div className="z-20 flex flex-col items-start gap-3">
          <p className="items-center truncate text-left text-sm font-semibold text-light-1">
            {title}
          </p>
          <p className="text-xs leading-relaxed text-light-2">{description}</p>
        </div>
        <div className="absolute bottom-[70px] items-center gap-1.5 text-xs font-medium text-yellow-2">
          <div className="flex items-center gap-1.5 text-xs font-medium text-yellow-2">
            {endDate ? (
              // <Image
              //   src="/icons/clock.svg"
              //   alt="Clock Icon"
              //   width={14}
              //   height={14}
              //   className="shrink-0"
              // />
              <Clock className="size-3.5" />
            ) : (
              <Loader2 className="size-3.5 animate-spin" />
            )}
            <span ref={timeLeftRef}>{"00:00:00:00"}</span>
          </div>
        </div>
        <div className="relative flex w-full items-center justify-center">
          <Button
            variant={buttonVariant}
            onClick={() => router.push(route)}
            size={"sm"}
            className="h-[32px] w-full"
          >
            <Trans id="navbar.view_event">View Event</Trans>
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
            alt={"Event Icon"}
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
