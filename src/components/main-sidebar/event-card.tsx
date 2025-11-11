import { Trans } from "@lingui/react/macro";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";

import type { ButtonProps } from "@/components/ui/button";
import { Button } from "@/components/ui/button";
import Clock from "@/icons/clock.svg";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";

const PRESETS: Record<
  "gold" | "red",
  {
    background: string;
    valuePillBackground: string;
    buttonVariant: ButtonProps["variant"];
  }
> = {
  gold: {
    background: "linear-gradient(180deg, #1F1615 0%, #B07F35 100%)",
    valuePillBackground:
      "radial-gradient(263.83% 50% at 50% 0%, rgba(208, 142, 50, 0.80) 0%, rgba(136, 86, 15, 0.80) 100%)",
    buttonVariant: "default",
  },
  red: {
    background: "linear-gradient(180deg, #1F1615 0%, #B03535 100%)",
    valuePillBackground:
      "radial-gradient(263.83% 50% at 50% 0%, rgba(219, 59, 59, 0.80) 0%, rgba(136, 15, 15, 0.80) 100%)",
    buttonVariant: "red",
  },
};

interface EventCardProps {
  endDate: string;
  icon: string;
  route: string;
  color: string;
  prizePool: number;
  variant?: "gold" | "red";
  background?: string;
  valueIcon?: React.ElementType;
  svgIcon?: React.ElementType;
}

const EventCard = (eventData: EventCardProps) => {
  const router = useRouter();

  const {
    endDate,
    color,
    icon,
    route,
    prizePool,
    variant = "gold",
    background,
    valueIcon: ValueIcon = Coin,
    svgIcon: SvgIcon = Coin,
  } = eventData;

  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  const hasEndDate = useMemo(() => !!endDate, [endDate]);

  useEffect(() => {
    if (!hasEndDate) return;

    const target = new Date(endDate).getTime();
    const calculate = () => {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
      );
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculate();
    const timer = setInterval(calculate, 1000);
    return () => clearInterval(timer);
  }, [hasEndDate, endDate]);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg min-w-[226px] w-full h-[142px] p-4 transition-all duration-300",
        "group-data-[collapsible=icon]:min-w-[42px] group-data-[collapsible=icon]:w-[42px] group-data-[collapsible=icon]:h-[42px] group-data-[collapsible=icon]:p-0",
      )}
      style={{
        background: background || PRESETS[variant].background,
      }}
    >
      <div className="pointer-events-none absolute inset-0 group-data-[collapsible=icon]:hidden">
        <div className="absolute left-[calc(50%-150px)] top-[calc(50%-50px)] size-[68px] rotate-[256deg] opacity-20 ">
          <SvgIcon
            alt="bg-icon"
            width={68}
            height={68}
            className="size-full object-cover"
          />
        </div>
        <div className="absolute left-[calc(50%+58px)] top-[calc(50%-90px)] size-[41px] rotate-[256deg] opacity-60">
          <SvgIcon
            alt="bg-icon"
            width={41}
            height={41}
            className="size-full object-cover"
          />
        </div>
        <div className="absolute left-[calc(50%-30px)] top-[calc(50%-75px)] size-[22px] rotate-[9deg] opacity-10">
          <SvgIcon
            alt="bg-icon"
            width={22}
            height={22}
            className="size-full object-cover"
          />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 hidden items-center justify-center group-data-[collapsible=icon]:flex">
        <Image
          src={icon}
          alt="Event Logo"
          width={20}
          height={20}
          className="size-9 object-contain"
        />
      </div>

      <div className="relative flex size-full flex-col gap-3 group-data-[collapsible=icon]:hidden">
        <div className="flex w-full items-center gap-2">
          <div className="flex-1">
            <Image
              src={icon}
              alt="Event Logo"
              width={88}
              height={variant === "red" ? 61 : 46}
              className={cn(
                "w-[88px] object-contain",
                variant === "red" ? "h-[61px]" : "h-[46px]",
              )}
            />
          </div>

          <div className="flex w-[97px] flex-col items-stretch">
            <div
              className="flex items-center justify-center gap-1 rounded-t-lg border border-[rgba(255,226,226,0.2)] p-2 "
              style={{
                background: PRESETS[variant].valuePillBackground,
              }}
            >
              <ValueIcon className="size-[11px]" />
              <p className="text-[14px] font-bold leading-none text-white">
                {prizePool === 0 ? (
                  <Loader2 className="size-[14px] animate-spin text-light-2" />
                ) : (
                  prizePool
                )}
              </p>
            </div>
            <div className="flex items-center justify-center gap-1 rounded-b-lg bg-black/40 px-0 py-2">
              {hasEndDate ? (
                <Clock className="size-[14px] text-light-2" />
              ) : (
                <Loader2 className="size-[14px] animate-spin text-light-2" />
              )}
              <p className="text-center text-[10px] font-bold text-light-2">
                {timeLeft ? `${timeLeft.days} D` : "-- D"}
              </p>
              <p className="text-center text-[10px] font-bold text-light-2">
                {timeLeft ? `${timeLeft.hours} H` : "-- H"}
              </p>
              <p className="text-center text-[10px] font-bold text-light-2">
                {timeLeft ? `${timeLeft.seconds} S` : "-- S"}
              </p>
            </div>
          </div>
        </div>

        <Button
          variant={PRESETS[variant].buttonVariant}
          onClick={() => router.push(route)}
          size="sm"
          className="h-[34px] w-full"
        >
          <Trans id="navbar.event.enter">Enter</Trans>
        </Button>
      </div>

      <div
        className="pointer-events-none absolute inset-0 group-data-[collapsible=icon]:hidden"
        style={{
          background: `linear-gradient(to top, ${color}26 0%, transparent 60%)`,
        }}
      />
    </div>
  );
};
export { EventCard };
