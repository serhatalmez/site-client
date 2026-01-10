import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { LeaderboardEntriesTable } from "@/app/leaderboard/components/leaderboard-entries";
import { getUsedAffiliateCode } from "@/features/affiliates/domain";
import { useAppStore } from "@/features/app/store";
import {
  getCreatorLeaderboard,
  getLeaderboard,
  getOwnCreatorLeaderboard,
} from "@/features/leaderboard/domain";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import type {
  IParticipant,
  LeaderboardEntryForTable,
} from "@/features/leaderboard/types";

export const CreatorLeaderboard = () => {
  const [participants, setParticipants] = useState<IParticipant[]>([]);
  const [haveUsedCode, setHaveUsedCode] = useState(false);
  const [currentTab, setCurrentTab] = useState("general");
  const [creatorName, setCreatorName] = useState("");
  const [creatorPrizeDistribution, setCreatorPrizeDistribution] = useState<
    number[]
  >([]);
  const [creatorEndDate, setCreatorEndDate] = useState<string>("");

  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );
  const { data: usedCodeData } = useQuery({
    queryKey: ["usedAffiliateCode"],
    queryFn: getUsedAffiliateCode,
  });

  const { data: creatorData } = useQuery({
    queryKey: ["creatorLeaderboard"],
    queryFn: getCreatorLeaderboard,
  });

  const { data: ownCreatorLeaderboard } = useQuery({
    queryKey: ["ownCreatorLeaderboard"],
    queryFn: getOwnCreatorLeaderboard,
  });

  useEffect(() => {
    if (usedCodeData?.data && creatorData?.data) {
      setHaveUsedCode(true);
      setParticipants(creatorData.data.users);
      setCreatorName(creatorData.data.affiliate.username);
      setCreatorPrizeDistribution(creatorData.data.prizeDistribution);
      setCreatorEndDate(creatorData.data.end);
    }
  }, [usedCodeData, creatorData]);

  const { data: initialData } = useQuery({
    queryKey: ["leaderboard"],
    queryFn: getLeaderboard,
  });

  useEffect(() => {
    if (initialData && initialData.data) {
      useLeaderboardStore.setState({
        leaderboard: initialData.data,
        leaderboardEndDate: initialData.data.endDate,
        loading: false,
        isRaffle: false,
      });
    }
  }, [initialData]);

  const {
    leaderboardEndDate,
    leaderboard,
    prizeDistribution: lbPrizeDistribution,
  } = useLeaderboardStore(
    useShallow((state) => ({
      leaderboardEndDate: state.leaderboardEndDate,
      leaderboard: state.leaderboard,
      prizeDistribution: state.prizeDistribution,
    })),
  );

  const getPrize = (index: number) =>
    leaderboard && lbPrizeDistribution ? lbPrizeDistribution[index] : 0;

  const entries =
    (leaderboard?.entries.map((entry, index) => ({
      ...entry,
      rank: "rank" in entry ? entry.rank : index + 1,
      prize: getPrize(index),
    })) as LeaderboardEntryForTable[]) || [];

  const cLbEntries = participants.map((entry, index) => ({
    ...entry,
    rank: index + 1,
    prize: creatorPrizeDistribution[index] || 0,
    totalWager: Number(entry.totalAmount),
    totalPoints: Number(entry.totalAmount),
    tickets: 0,
  })) as LeaderboardEntryForTable[];

  const ownLbEntries =
    (ownCreatorLeaderboard?.data?.users.map((entry, index) => ({
      ...entry,
      rank: index + 1,
      prize: creatorPrizeDistribution[index] || 0,
      totalWager: Number(entry.totalAmount),
      totalPoints: Number(entry.totalAmount),
      tickets: 0,
    })) as LeaderboardEntryForTable[]) || [];

  const switchTab = (index: number) => {
    setCurrentTab(
      index === 0
        ? "general"
        : index === 1
          ? "creator"
          : "ownCreatorLeaderboard",
    );
  };

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="bg-themeC-4 w-full flex-col rounded-lg py-3">
        {currentTab === "creator" && (
          <div className="flex flex-col gap-3 md:px-3">
            <LeaderboardEntriesTable entries={cLbEntries} />
          </div>
        )}
        {currentTab === "ownCreatorLeaderboard" && (
          <div className="flex flex-col gap-3 md:px-3">
            <LeaderboardEntriesTable entries={ownLbEntries} />
          </div>
        )}
        {currentTab === "general" && (
          <div className="flex flex-col gap-3 md:px-3">
            <LeaderboardEntriesTable entries={entries} />
          </div>
        )}
      </div>
    </div>
  );
};
