import { useQuery } from "@tanstack/react-query";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { OtherEntries } from "@/app/[lang]/leaderboard/components/other-entries";
import { TopThreeWrapper } from "@/app/[lang]/leaderboard/components/top-three";
import { useAppStore } from "@/features/app/store";
import { getLeaderboard } from "@/features/leaderboard/domain";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import Clock from "@/icons/clock.svg";
import Trophy from "@/icons/trophy.svg";

const Leaderboard = () => {
  const { data: leaderboardResponse } = useQuery({
    queryKey: ["leaderboard"],
    queryFn: getLeaderboard,
  });

  const [timeRemaining, setTimeRemaining] = useState<string>("");
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const userPlacement = useMemo(() => {
    if (!leaderboardResponse || !leaderboardResponse.data || !me) return null;

    for (let i = 0; i < leaderboardResponse?.data?.entries.length; i++) {
      const entry = leaderboardResponse.data.entries[i];

      if (entry.userId === useAppStore.getState().me?.id) {
        return i + 1; // Return the placement (1-indexed)
      }
    }
  }, [leaderboardResponse, me]);

  useEffect(() => {
    if (leaderboardResponse && leaderboardResponse.data) {
      useLeaderboardStore.setState({
        leaderboard: leaderboardResponse.data,
        leaderboardEndDate: leaderboardResponse.data.endDate,
        loading: false,
        isRaffle: false,
      });
    }
  }, [leaderboardResponse]);

  const getTimeRemaining = useCallback(() => {
    const now = new Date();
    const end = new Date(leaderboardResponse?.data?.endDate || now);
    const total = end.getTime() - now.getTime();
    const seconds = Math.floor((total / 1000) % 60);
    const minutes = Math.floor((total / 1000 / 60) % 60);
    const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
    const days = Math.floor(total / (1000 * 60 * 60 * 24));
    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }, [leaderboardResponse]);

  useEffect(() => {
    const updateTimeRemaining = () => {
      setTimeRemaining(getTimeRemaining());
    };

    updateTimeRemaining();
    const timer = setInterval(updateTimeRemaining, 1000);

    return () => clearInterval(timer);
  }, [getTimeRemaining]);

  return (
    <div className="flex w-full flex-col">
      <div className="relative mt-4">
        <TopThreeWrapper />

        <div className="flex flex-col gap-2.5 max-md:mt-96 lg:mt-96">
          <div className="flex w-full items-center justify-between">
            <div className="z-10 flex items-center gap-2">
              <Trophy className="size-4 text-light-2" />
              <span className="font-semibold text-light-2">
                {userPlacement ? `#${userPlacement}` : "#N/A"}
              </span>
            </div>
            <div className="z-10 flex items-center gap-2">
              <Clock className="size-4 text-yellow-2" />
              <span className="font-medium text-yellow-2">{timeRemaining}</span>
            </div>
          </div>
          <OtherEntries isRaffle={false} />
        </div>
      </div>
    </div>
  );
};

export { Leaderboard };
