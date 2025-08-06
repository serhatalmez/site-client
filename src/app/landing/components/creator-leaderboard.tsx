import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import LeaderboardTimer from "@/app/leaderboard/components/leaderboard-timer";
import { LeaderboardEntriesNormal } from "@/app/leaderboard/components/other-entries";
import { Tabs } from "@/components/tabs";
import type { IParticipant } from "@/contexts/LeaderBoardContext/types";
import { getUsedAffiliateCode } from "@/features/affiliates/domain";
import { useAppStore } from "@/features/app/store";
import {
  getCreatorLeaderboard,
  getLeaderboard,
  getOwnCreatorLeaderboard,
} from "@/features/leaderboard/domain";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import Coin from "@/icons/coin.svg";
import GiftFilled from "@/icons/gift_filled.svg";
import Leaderboard from "@/icons/leaderboard.svg";
import { commafy } from "@/utils/commafy";

import ParticipantEntry from "./participiant-entry";

export const CreatorLeaderboard = () => {
  const [perticipants, setPerticipants] = useState<IParticipant[]>([]);
  const [haveUsedCode, setHaveUsedCode] = useState(false);
  const [currentTab, setCurrentTab] = useState("general");
  const [prizeDistribution, setPrizeDistribution] = useState<number[]>([]);
  const [creatorName, setCreatorName] = useState("");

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
      setPerticipants(creatorData.data.users);
      setPrizeDistribution(creatorData.data.prizeDistribution);
      setCreatorName(creatorData.data.affiliate.username);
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
        totalPrize: initialData.data.prize,
      });
    }
  }, [initialData]);

  // const totalValue = useMemo(() => {
  //   return perticipants.reduce(
  //     (acc, item) => acc + parseInt(item.totalAmount.toString()),
  //     0,
  //   );
  // }, [perticipants]);

  useEffect(() => {
    if (currentTab === "creator") {
      // change total prize to prizeDistribution added
      const totalPrize = prizeDistribution.reduce(
        (acc, prize) => acc + prize,
        0,
      );
      useLeaderboardStore.setState({ totalPrize });
      const endDate = creatorData?.data?.end;
      useLeaderboardStore.setState({ leaderboardEndDate: endDate });
    } else if (currentTab === "general") {
      if (initialData && initialData.data) {
        useLeaderboardStore.setState({
          totalPrize: initialData?.data.prize || 0,
          leaderboardEndDate: initialData?.data.endDate,
        });
      }
    } else if (currentTab === "ownCreatorLeaderboard") {
      const totalPrize =
        ownCreatorLeaderboard?.data?.prizeDistribution.reduce(
          (acc, prize) => acc + prize,
          0,
        ) || 0;
      useLeaderboardStore.setState({ totalPrize });
      const endDate = ownCreatorLeaderboard?.data?.end;
      useLeaderboardStore.setState({ leaderboardEndDate: endDate });
    }
  }, [currentTab]);

  const { leaderboardEndDate, totalPrize } = useLeaderboardStore(
    useShallow((state) => ({
      leaderboardEndDate: state.leaderboardEndDate,
      totalPrize: state.totalPrize,
    })),
  );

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
    <div className="mt-16 flex w-full flex-col gap-4">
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
              {commafy(totalPrize)}
            </span>
          </div>

          <LeaderboardTimer
            duration={currentTab === "general" ? "WEEKLY" : ""}
            endDate={leaderboardEndDate}
          />
        </div>
      </div>
      <div className="w-full flex-col rounded-md bg-sidebar py-3">
        <div className="flex justify-between px-4 pb-3 text-xs font-medium uppercase tracking-wider text-gray-500 max-md:flex-col max-md:gap-2">
          <div className="w-full text-left">User</div>

          <div className="flex items-center gap-16 max-md:gap-3">
            <div className="text-left">Points</div>
            <div className="text-right max-md:w-full">Prize</div>
            <div className="text-end">Rank</div>
          </div>
        </div>
        {currentTab === "creator" && (
          <div className="w-full min-w-full border-spacing-8">
            {haveUsedCode && (
              <CreatorLeaderboardEntries
                participants={perticipants}
                prizeDistribution={prizeDistribution}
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
            <LeaderboardEntriesNormal size={10} />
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
    <div className={`flex flex-col gap-3 md:px-3 ${boxClassName}`}>
      {participants.map((participant, index) => (
        <ParticipantEntry
          key={index}
          index={index}
          item={participant}
          prize={prizeDistribution[index] || 0}
        />
      ))}
    </div>
  );
};
