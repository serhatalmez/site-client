"use client";
import { Trans } from "@lingui/react/macro";
import { useEffect, useRef, useState } from "react";

import Clock from "@/icons/clock.svg";
import Trophy from "@/icons/trophy.svg";

import { OtherEntries } from "../other-entries";
import PastRaffle from "./past-raffle";

export default function LeaderBoardNewRaffle({ endDate }: { endDate: string }) {
  const getDaysSinceStart = () => {
    const now = new Date();
    const end = new Date(endDate);
    const daysInAWeek = 7;

    const msInDay = 1000 * 60 * 60 * 24;
    const daysUntilEnd = Math.floor((end.getTime() - now.getTime()) / msInDay);
    const daysSinceStart = Math.max(0, daysInAWeek - daysUntilEnd);
    return Math.min(daysSinceStart, 6);
  };

  const maxFrame = getDaysSinceStart();
  const imgRef = useRef<HTMLImageElement>(null);
  const frameRef = useRef(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<string>("");
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (frameRef.current < maxFrame) {
        frameRef.current += 1;
        const img = imgRef.current;
        if (img) {
          img.src = `/assets/leaderboards/raffle-day-${frameRef.current}.webp`;
          img.alt = `Raffle Day ${frameRef.current}`;
        }
      } else if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }, 250);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [maxFrame]);

  const getTimeRemaining = () => {
    const now = new Date();
    const end = new Date(endDate);
    const total = end.getTime() - now.getTime();
    const seconds = Math.floor((total / 1000) % 60);
    const minutes = Math.floor((total / 1000 / 60) % 60);
    const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
    const days = Math.floor(total / (1000 * 60 * 60 * 24));
    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  };

  useEffect(() => {
    const updateTimeRemaining = () => {
      setTimeRemaining(getTimeRemaining());
    };

    updateTimeRemaining();
    const timer = setInterval(updateTimeRemaining, 1000);

    return () => clearInterval(timer);
  }, [endDate]);

  return (
    <div className="flex size-full flex-col items-center justify-center gap-12 text-white">
      <div className="relative mb-12 flex size-[400px] items-center justify-center max-md:mb-8 max-md:size-[250px]">
        {/* i used img here as next/image doesnt allow this */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src="/assets/leaderboards/raffle-day-0.webp"
          alt="Raffle Day 0"
          className="user-select-none pointer-events-none size-full object-contain"
        />
        <div className="absolute -bottom-2 left-20 size-36 rounded-full bg-[#da1818] opacity-90 mix-blend-color-dodge blur-[134px]" />
        <div className="absolute -bottom-0 left-28 size-28 rounded-full bg-[#da1818] opacity-90 mix-blend-color-dodge blur-[134px]" />
      </div>

      <div className="relative flex size-full flex-col items-center justify-center gap-2.5">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="size-4 text-light-2" />
            <span className="font-semibold text-light-2">
              <Trans id="raffle.placement">Placement</Trans>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="size-4 text-yellow-2" />
            <span className="font-medium text-yellow-2">{timeRemaining}</span>
          </div>
        </div>
        <OtherEntries isRaffle={true} />
      </div>
      <PastRaffle />
    </div>
  );
}
