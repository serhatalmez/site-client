import Image from "next/image";
import React, { useEffect } from "react";

import { CoinDisplayer } from "@/components/coin-displayer";
import { Button } from "@/components/ui/button";
import { EventVariant, Leaderboard } from "@/features/leaderboard/types";
import { cn } from "@/lib/utils";

interface VariantConfig {
  primaryColor: string;
  active: string;
  borderColor: string;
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
  leaderboard,
  isActive,
  onClick,
  onLearnMore,
}: {
  leaderboard: Leaderboard;
  isActive: boolean;
  onClick: () => void;
  onLearnMore: () => void;
}) => {
  const daysRef = React.useRef<HTMLSpanElement>(null);
  const hoursRef = React.useRef<HTMLSpanElement>(null);
  const minutesRef = React.useRef<HTMLSpanElement>(null);
  const progressRef = React.useRef<SVGCircleElement>(null);
  const variants: Record<EventVariant, VariantConfig> = {
    WEEKLY: {
      primaryColor: "#FFA43F",
      borderColor: "border-[#DC7E20]/10 hover:border-[#DC7E20]/20",
      active: "border-[#DC7E20]/30",
      description: "Finish your week with a banger, my guy!",
      button: {
        variant: "white" as const,
        text: "Learn More",
      },
      hasBackgroundImage: true,
      imagePath: "/assets/landing/orange-event-card.png",
    },
    DAILY: {
      primaryColor: "#595EFF",
      borderColor: "border-[#2065DC]/10 hover:border-[#2065DC]/20",
      active: "border-[#2065DC]/30",
      description: "Finish your day with a banger, my guy!",
      button: {
        variant: "white" as const,
        text: "Learn More",
      },
      hasBackgroundImage: true,
      imagePath: "/assets/landing/blue-event-card.png",
    },
  };

  const config = variants[leaderboard.type];

  useEffect(() => {
    const updateTimer = () => {
      if (!leaderboard.endDate) return;

      const end = new Date(leaderboard.endDate).getTime();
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
  }, [leaderboard.endDate]);

  return (
    <div
      className={cn(
        "relative flex size-full items-center justify-between rounded-xl border-2 p-4 cursor-pointer transition-colors duration-300",
        `${config.borderColor}`,
        isActive && config.active,
      )}
      onClick={onClick}
    >
      {config.hasBackgroundImage && config.imagePath && (
        <div className="pointer-events-none absolute right-0 top-0 size-full">
          <Image
            src={config.imagePath}
            alt="Event Card"
            layout="fill"
            objectFit="cover"
            className="rounded-[10px]"
          />
        </div>
      )}
      <div className="z-50 flex h-full flex-col">
        <h1 className="text-lg flex-col font-bold text-light-1 inline-flex">
          <CoinDisplayer
            amount={leaderboard.type === "DAILY" ? 5000 : 25000}
            animate
            size={"xl"}
          />
          <span>{leaderboard.name}</span>
        </h1>

        <div className="text-light-4 text-xs font-medium mt-2">
          {leaderboard.metadata?.description || config.description}
        </div>
        <Button
          variant={config.button.variant}
          className="w-fit mt-auto"
          size={"sm"}
          onClick={(e) => {
            e.stopPropagation();
            onLearnMore();
          }}
        >
          {config.button.icon && config.button.icon}
          <span className="text-xs">{config.button.text}</span>
        </Button>
      </div>
      <div className="relative z-50 size-[110px] aspect-square">
        <div className="absolute z-50 flex size-full flex-col items-center justify-center text-light-1">
          <span className="text-xs font-semibold text-[#727D96]">Ends in:</span>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5 font-bold">
              <span className="text-sm text-white" ref={daysRef}></span>
              <span className="text-light-2 text-xs">D</span>
            </div>
            <div className="flex items-center gap-0.5 font-bold">
              <span className="text-sm text-white" ref={hoursRef}></span>
              <span className="text-light-2 text-xs">H</span>
            </div>
          </div>
        </div>
        <svg className="bg-dark-2 size-full -rotate-90 rounded-full">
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
  );
};

export default EventCard;
