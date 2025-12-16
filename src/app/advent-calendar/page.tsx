"use client";

import { useQuery } from "@tanstack/react-query";
import { useShallow } from "zustand/react/shallow";

import { ADVENT_QUERY_KEYS } from "@/features/advent/constants";
import { getAdventDays } from "@/features/advent/domain";
import { useAppStore } from "@/features/app/store";

import AdventCalendarHeader from "./components/calendar-header";
import CalendarItems from "./components/calendar-items";

const AdventCalendarPage = () => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const { data: days, isLoading } = useQuery({
    queryKey: [ADVENT_QUERY_KEYS.GET_DAYS],
    queryFn: getAdventDays,
    enabled: !!me,
  });

  const currentDay = new Date().getUTCDate();

  return (
    <>
      <div className="main-padding relative flex w-full flex-col items-center">
        <AdventCalendarHeader
          hasRedeemedToday={
            (days?.data ?? Array.from({ length: 25 }))[currentDay - 1] != null
          }
          day={currentDay}
        />
        <CalendarItems
          items={(() => {
            if (isLoading || !me || !days?.success || !days.data) {
              return Array.from({ length: 25 });
            }

            return days.data;
          })()}
        />
      </div>
    </>
  );
};

export default AdventCalendarPage;
