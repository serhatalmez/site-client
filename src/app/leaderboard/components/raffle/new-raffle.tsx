"use client";
import { useEffect, useRef } from "react";

import { OtherEntries } from "../other-entries";

export default function LeaderBoardNewRaffle({ endDate }: { endDate: string }) {
  const getDaysSinceStart = () => {
    const now = new Date();
    const end = new Date(endDate);
    const daysInAWeek = 7;

    const msInDay = 1000 * 60 * 60 * 24;
    const daysUntilEnd = Math.floor((end.getTime() - now.getTime()) / msInDay);
    const daysSinceStart = Math.max(0, daysInAWeek - daysUntilEnd);
    return Math.min(daysSinceStart, 7);
  };

  const maxFrame = getDaysSinceStart();
  const imgRef = useRef<HTMLImageElement>(null);
  const frameRef = useRef(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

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

  return (
    <div className="flex size-full flex-col items-center justify-center gap-12 text-white">
      <div className="relative mb-12 size-[400px]">
        {/* i used img here as next/image doesnt allow this */}
        <img
          ref={imgRef}
          src="/assets/leaderboards/raffle-day-0.webp"
          alt="Raffle Day 0"
          width={788}
          height={888}
          className="user-select-none pointer-events-none size-fit object-contain"
        />
      </div>

      <div className="relative flex size-full flex-col items-center justify-center gap-2.5">
        <OtherEntries isRaffle={true} />
      </div>
    </div>
  );
}
