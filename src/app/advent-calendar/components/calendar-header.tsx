"use client";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useEffect, useMemo, useRef } from "react";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { ADVENT_QUERY_KEYS } from "@/features/advent/constants";
import { getAdventCase } from "@/features/advent/domain";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Clock from "@/icons/clock.svg";
import Coin from "@/icons/coin.svg";
import Locked from "@/icons/tier_locked.svg";
import { getTimeRemaining } from "@/utils/get-time-remaining";
import { transformAdventCaseForModal } from "@/utils/rewards-data-transform";

const AdventCalendarHeader = ({
  hasRedeemedToday,
  day,
}: {
  hasRedeemedToday: boolean;
  day: number;
}) => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const endTime = new Date("2025-12-26T00:00:00Z").getTime();
  const nextDayTime = useMemo(() => {
    const date = new Date();
    date.setUTCHours(24, 0, 0, 0);
    return date;
  }, []);

  const eventTimerRef = useRef<HTMLDivElement>(null);
  const nextDayTimerRef = useRef<HTMLSpanElement>(null);

  const inspectRewardCaseModal = useModal(EModalType.INSPECT_REWARD_CASE);

  useEffect(() => {
    const updateTimers = () => {
      const { days, hours, minutes, seconds } = getTimeRemaining(endTime);
      const {
        hours: nextDayHours,
        minutes: nextDayMinutes,
        seconds: nextDaySeconds,
      } = getTimeRemaining(nextDayTime.getTime());

      if (eventTimerRef.current) {
        eventTimerRef.current.innerHTML = `<span>${days}d</span><span>${hours}h</span><span>${minutes}m</span><span>${seconds}s</span>`;
      }
      if (nextDayTimerRef.current) {
        nextDayTimerRef.current.textContent = `${nextDayHours}h ${nextDayMinutes}m ${nextDaySeconds}s`;
      }
    };

    updateTimers();
    const interval = setInterval(updateTimers, 1000);

    return () => clearInterval(interval);
  }, [endTime, nextDayTime]);

  const { data: adventCase, isLoading } = useQuery({
    queryKey: [ADVENT_QUERY_KEYS.GET_CASE],
    queryFn: getAdventCase,
    enabled: !!me,
  });

  return (
    <div className="z-10 -mt-3.5 flex w-full flex-col items-center gap-6 p-8 pt-0">
      <div className="pointer-events-none flex select-none flex-col items-center">
        <Image
          src="https://cdn.csgold.bet/assets/v2/advent-2025/cozy_christmas.webp"
          alt="Advent Calendar Logo"
          width={283}
          height={159}
        />
        <div
          className="relative -mt-4 flex h-[72px] w-full items-center justify-center gap-3 rounded-lg px-6"
          style={{
            background:
              "linear-gradient(86.18deg, #272D3C 0.25%, #485679 26.11%, #353D52 49.58%, #485679 76.41%, #192238 99.88%)",
            boxShadow: "inset 0px 4px 10px rgba(170, 190, 255, 0.45)",
          }}
        >
          <Image
            src="https://cdn.csgold.bet/assets/v2/advent-2025/snowcap.webp"
            alt="Snow Cap"
            width={57}
            height={24}
            className="absolute -left-0.5 -top-2"
          />
          <Coin className="size-12" />
          <span className="text-5xl font-bold text-light-1">300,000</span>
        </div>
      </div>
      <div className="flex select-none items-center gap-4 py-1">
        <Clock className="size-[14px] text-light-2" />
        <div
          ref={eventTimerRef}
          className="flex items-center gap-2 font-bold text-light-2"
        >
          <span>0d</span>
          <span>0h</span>
          <span>0m</span>
          <span>0s</span>
        </div>
      </div>
      <div className="w-full max-w-md select-none text-center text-xs leading-5 text-light-4">
        <span className="font-bold">
          CSanta is here and ready to give back this Christmas!
        </span>{" "}
        Comeback each day throughout December and discover a new daily reward
        ready to claim.
      </div>
      <Button
        size="sm"
        className="w-fit rounded px-4 py-2"
        // disabled={hasRedeemedToday || isLoading || !adventCase?.data}
        disabled={isLoading || !adventCase?.data}
        onClick={() =>
          inspectRewardCaseModal.openModal(
            transformAdventCaseForModal(adventCase?.data || [], day),
          )
        }
      >
        <Locked className="size-[14px]" />
        <span ref={nextDayTimerRef}>0h 0m 0s</span>
      </Button>
    </div>
  );
};

export default AdventCalendarHeader;
