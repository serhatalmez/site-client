import { useQuery } from "@tanstack/react-query";
import { Trans } from "@lingui/react/macro";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { LeaderboardEntriesTable } from "@/app/leaderboard/components/leaderboard-entries";
import { getUsedAffiliateCode } from "@/features/affiliates/domain";
import { useAppStore } from "@/features/app/store";
import { getLeaderboards } from "@/features/leaderboard/domain";
import type {
  IParticipant,
  LeaderboardEntryForTable,
} from "@/features/leaderboard/types";

import EventCard from "./event-card";

export const CreatorLeaderboard = () => {
  const [currentTab, setCurrentTab] = useState(0);

  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const { data: leaderboardResponse } = useQuery({
    queryKey: ["leaderboards"],
    queryFn: getLeaderboards,
  });

  const leaderboards = leaderboardResponse?.data || [];

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="relative flex h-max flex-col gap-3">
        <p className="font-semibold text-light-3 text-xs">
          <Trans id="landing.title.2.theme-c">Events</Trans>
        </p>
        <div className="grid md:h-[186px] w-full grid-cols-1 md:grid-cols-3 items-center gap-2.5">
          {leaderboards.map((lb, index) => (
            <EventCard
              key={lb.name}
              onClick={() => setCurrentTab(index)}
              leaderboard={lb}
              isActive={currentTab === index}
            />
          ))}
        </div>
      </div>

      <LeaderboardEntriesTable
        entries={
          (leaderboards[currentTab]?.entries.map((entry, index) => ({
            ...entry,
            rank: "rank" in entry ? entry.rank : index + 1,
          })) as LeaderboardEntryForTable[]) || []
        }
      />
    </div>
  );
};
