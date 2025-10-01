import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { LeaderboardEntriesTable } from "@/app/leaderboard/components/leaderboard-entries";
import LeaderboardTimer from "@/app/leaderboard/components/leaderboard-timer";
import { Tabs } from "@/components/tabs";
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
import Coin from "@/icons/coin.svg";
import GiftFilled from "@/icons/gift_filled.svg";
import Leaderboard from "@/icons/leaderboard.svg";
import { commafy } from "@/utils/commafy";

import ParticipantEntry from "./participiant-entry";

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
      rank: index + 1,
      prize: getPrize(index),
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
      <div className="flex w-full items-center justify-between gap-4 max-md:flex-wrap">
        <div className="[&_div]justify-between flex gap-2 max-md:w-full [&_div]:flex-nowrap">
          <Tabs
            tabs={[
              {
                name: "Leaderboard",
                icon: <Leaderboard />,
                content: null,
              },
              ...(me && haveUsedCode
                ? [
                    {
                      name: `${creatorName} Leaderboard`,
                      icon: <GiftFilled />,
                      content: null,
                    },
                  ]
                : []),
              ...(me && ownCreatorLeaderboard?.data?.users?.length
                ? [
                    {
                      name: "My Leaderboard",
                      icon: <GiftFilled />,
                      content: null,
                    },
                  ]
                : []),
            ]}
            currentIndex={
              currentTab === "general" ? 0 : currentTab === "creator" ? 1 : 2
            }
            tabsClassName="max-md:flex-col"
            containerClassName="max-md:w-full"
            buttonClassName="max-md:w-full"
            showContent={false}
            onTabChange={switchTab}
          />
        </div>
        <div className="flex h-9 items-center gap-2 text-light-2 max-md:w-full max-md:gap-2">
          <div className="text-gray-4 flex h-9 items-center gap-4 rounded bg-dark-1 px-3 py-2 text-xs font-bold max-md:w-full max-md:justify-center max-md:gap-1 max-md:text-xs">
            <span className="text-light-2">Total Value</span>

            <span className="flex items-center gap-1.5 text-yellow-2 max-md:gap-1">
              <Coin className="size-4 max-md:size-3" />
              {commafy(
                currentTab === "general"
                  ? lbPrizeDistribution.reduce((acc, curr) => acc + curr, 0)
                  : creatorPrizeDistribution.reduce(
                      (acc, curr) => acc + curr,
                      0,
                    ),
              )}
            </span>
          </div>

          <LeaderboardTimer
            duration={currentTab === "general" ? "WEEKLY" : ""}
            endDate={
              currentTab === "general" ? leaderboardEndDate : creatorEndDate
            }
          />
        </div>
      </div>
      <div className="w-full flex-col rounded-md bg-sidebar py-3">
        {currentTab === "creator" && (
          <div className="w-full min-w-full border-spacing-8">
            {haveUsedCode && (
              <CreatorLeaderboardEntries
                participants={participants}
                prizeDistribution={creatorPrizeDistribution}
              />
            )}
          </div>
        )}
        {currentTab === "ownCreatorLeaderboard" &&
          ownCreatorLeaderboard?.data?.users &&
          ownCreatorLeaderboard.data.users.length > 0 && (
            <div className="flex flex-col gap-3 md:px-3">
              {ownCreatorLeaderboard.data.users.map((item, index) => (
                <ParticipantEntry
                  key={index}
                  index={index}
                  item={item}
                  prize={
                    ownCreatorLeaderboard.data
                      ? ownCreatorLeaderboard.data.prizeDistribution?.[index] ||
                        0
                      : 0
                  }
                />
              ))}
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

export const CreatorLeaderboardEntries = ({
  participants,
  prizeDistribution,
  boxClassName = "",
}: {
  participants: IParticipant[];
  prizeDistribution: number[];
  boxClassName?: string;
}) => {
  return (
    <td>
      {participants.map((participant, index) => (
        <ParticipantEntry
          key={index}
          index={index}
          item={participant}
          prize={prizeDistribution[index] || 0}
        />
      ))}
    </td>
  );
};
