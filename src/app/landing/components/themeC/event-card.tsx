import { Button } from "@/components/ui/button";
import MatchBetting from "@/icons/match-betting.svg";
import Trophy from "@/icons/trophy.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import Image from "next/image";
import React, { useEffect } from "react";
type EventVariant = "weekly" | "daily";

interface VariantConfig {
  background: string;
  primaryColor: string;
  borderColor: string;
  badge: {
    text: string;
    className: string;
  };
  title: React.ReactNode;
  description: string;
  button: {
    variant: "white" | "secondary";
    icon?: React.ReactNode;
    text: string;
  };
  hasBackgroundImage: boolean;
  imagePath: string;
}

const EventCard = ({
  cardVariant = "weekly",
  leaderboardEndDate,
}: {
  cardVariant: EventVariant;
  leaderboardEndDate: string;
}) => {
  const daysRef = React.useRef<HTMLSpanElement>(null);
  const hoursRef = React.useRef<HTMLSpanElement>(null);
  const minutesRef = React.useRef<HTMLSpanElement>(null);
  const progressRef = React.useRef<SVGCircleElement>(null);
  const variants: Record<EventVariant, VariantConfig> = {
    weekly: {
      background: "bg-[#25201C]",
      primaryColor: "#FFA43F",
      borderColor: "border-[#DC7E20]/10",
      badge: {
        text: "Event",
        className:
          "text-green-5 bg-green-5/10 shadow-[inset_0px_1px_0px_rgba(0,_255,_106,_0.1)]",
      },
      title: (
        <div className="flex items-center gap-1">
          <span>25,000 Weekly Race</span>
        </div>
      ),
      description: "Finish your week with a banger, my guy!",
      button: {
        variant: "white" as const,
        text: "Learn More",
      },
      hasBackgroundImage: true,
      imagePath: "/assets/landing/orange-event-card.png",
    },
    daily: {
      background: "bg-[#1C1D25]",
      primaryColor: "#595EFF",
      borderColor: "border-[#2065DC]/10",
      badge: {
        text: "Event",
        className:
          "text-green-5 bg-green-5/10 shadow-[inset_0px_1px_0px_rgba(0,_255,_106,_0.1)]",
      },
      title: (
        <div className="flex items-center gap-1">
          <span>5,000 Daily Race</span>
        </div>
      ),
      description: "Finish your day with a banger, my guy!",
      button: {
        variant: "white" as const,
        text: "Learn More",
      },
      hasBackgroundImage: true,
      imagePath: "/assets/landing/blue-event-card.png",
    },
  };

  const config = variants[cardVariant];

  useEffect(() => {
    const updateTimer = () => {
      if (!leaderboardEndDate) return;

      const end = new Date(leaderboardEndDate).getTime();
      const now = new Date().getTime();
      const difference = end - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
          .toString()
          .padStart(2, "0");
        const hours = Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        )
          .toString()
          .padStart(2, "0");
        const minutes = Math.floor(
          (difference % (1000 * 60 * 60)) / (1000 * 60),
        )
          .toString()
          .padStart(2, "0");
        const seconds = Math.floor((difference % (1000 * 60)) / 1000)
          .toString()
          .padStart(2, "0");

        if (daysRef.current) daysRef.current.textContent = days;
        if (hoursRef.current) hoursRef.current.textContent = hours;
        if (minutesRef.current) minutesRef.current.textContent = minutes;
        const totalMinutes = 1440; // TODO: This should be dynamic based on event duration
        const remainingMinutes =
          parseInt(hours) * 60 + parseInt(minutes) + parseInt(seconds) / 60;
        const progress = (remainingMinutes / totalMinutes) * 100;
        if (progressRef.current) {
          const circumference = 2 * Math.PI * 52.5;
          progressRef.current.style.strokeDashoffset = `${circumference * (1 - progress / 100)}`;
        }
      }
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [leaderboardEndDate]);

  return (
    <div
      className={cn(
        "flex size-full flex-col rounded-lg p-px",
        config.background,
      )}
    >
      <div
        className={cn(
          "relative flex size-full items-center justify-between rounded-lg border-2 p-4",
          `${config.borderColor}`,
        )}
      >
        {config.hasBackgroundImage && config.imagePath && (
          <div className="pointer-events-none absolute right-0 top-0 size-full">
            <Image
              src={config.imagePath}
              alt="Event Card"
              layout="fill"
              objectFit="cover"
              className="rounded-md"
            />
          </div>
        )}
        <div className="z-50 flex h-full flex-col justify-between">
          <div
            className={cn(
              "w-fit gap-1 rounded-full px-3 py-1 text-[10px] font-semibold",
              config.badge.className,
            )}
          >
            {config.badge.text}
          </div>
          <div className="text-[22px] font-bold text-light-1">
            {config.title}
          </div>
          <div className="text-light-3 text-[10px] font-medium">
            {config.description}
          </div>
          <Button variant={config.button.variant} className="!h-8 w-fit py-2">
            {config.button.icon && config.button.icon}
            <span className="text-xs">{config.button.text}</span>
          </Button>
        </div>
        <div className="relative z-50 size-[110px]">
          <div className="absolute z-50 flex size-full flex-col items-center justify-center text-light-1">
            <span className="text-xs font-semibold text-[#727D96]">
              Ends in:
            </span>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5 font-bold">
                <span className="text-sm text-white" ref={daysRef}></span>
                <span className="text-light-3 text-xs">D</span>
              </div>
              <div className="flex items-center gap-0.5 font-bold">
                <span className="text-sm text-white" ref={hoursRef}></span>
                <span className="text-light-3 text-xs">H</span>
              </div>
            </div>
          </div>
          <svg className="bg-dark-6 size-full -rotate-90 rounded-full">
            <circle
              cx="55"
              cy="55"
              r="52.5"
              stroke="#404A60"
              strokeWidth="5"
              fill="none"
            />
            <circle
              ref={progressRef}
              cx="55"
              cy="55"
              r="52.5"
              stroke={config.primaryColor}
              strokeWidth="5"
              fill="none"
              strokeDasharray={336}
              strokeDashoffset={336}
              strokeLinecap="round"
              className="transition-all duration-300"
            />
          </svg>
        </div>
      </div>
      <div className="flex justify-between h-10 px-6 py-1">
        <div className="flex items-center gap-2">
          <Trophy className="!size-[14px] text-light-3" />
          <span className="font-medium text-xs text-light-3">
            Not entered yet
          </span>
        </div>
        <div className="flex items-center gap-2">
          <MatchBetting className="!size-[14px] text-light-3" />
          <span className="font-semibold text-xs text-light-3">
            {commafy(0)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
