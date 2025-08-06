import { Trans } from "@lingui/react/macro";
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

  useEffect(() => {
    if (usedCodeData?.data && creatorData?.data) {
      setHaveUsedCode(true);
      setPerticipants(creatorData.data.users);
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

  // const totalValue = useMemo(() => {
  //   return perticipants.reduce(
  //     (acc, item) => acc + parseInt(item.totalAmount.toString()),
  //     0,
  //   );
  // }, [perticipants]);

  const { leaderboardEndDate, prizeDistribution } = useLeaderboardStore(
    useShallow((state) => ({
      leaderboardEndDate: state.leaderboardEndDate,
      prizeDistribution: state.prizeDistribution,
    })),
  );

  const switchTab = (index: number) => {
    setCurrentTab(index === 1 ? "creator" : "general");
  };

  return (
    <div className="mt-16 flex w-full flex-col gap-4">
      <div className="flex w-full items-center justify-between gap-4 max-md:flex-wrap">
        <div className="[&_div]justify-between flex gap-2 [&_div]:flex-nowrap">
          <Tabs
            tabs={[
              {
                name: <Trans id="landing_leaderboard">Leaderboard</Trans>,
                icon: <Leaderboard />,
                content: null,
              },
              ...(me && haveUsedCode
                ? [
                    {
                      name: <Trans id="landing_creator_lb">Creator LB</Trans>,
                      icon: <GiftFilled />,
                      content: null,
                    },
                  ]
                : []),
            ]}
            currentIndex={currentTab === "creator" ? 1 : 0}
            showContent={false}
            onTabChange={switchTab}
          />
        </div>
        <div className="flex h-9 items-center gap-2 text-light-2 max-md:gap-2">
          <div className="text-gray-4 flex h-9 items-center gap-4 rounded  bg-dark-1 px-3 py-2 text-xs font-bold max-md:w-full max-md:gap-1 max-md:text-xs">
            <span className="text-light-2">
              <Trans id="create.leaderboard.totalValue">Total Value</Trans>
            </span>

            <span className="flex items-center gap-1.5 text-yellow-2 max-md:gap-1">
              <Coin className="size-4 max-md:size-3" />
              {commafy(prizeDistribution.reduce((acc, curr) => acc + curr, 0))}
            </span>
          </div>

          <LeaderboardTimer
            duration={
              currentTab === "general" ? (
                <Trans id="create.leaderboard.duration.weekly">WEEKLY</Trans>
              ) : (
                <Trans id="create.leaderboard.duration.daily">DAILY</Trans>
              )
            }
            endDate={leaderboardEndDate}
          />
        </div>
      </div>
      <div className="w-full flex-col rounded-md bg-sidebar py-3">
        <div className="flex justify-between px-4 pb-3 text-xs font-medium uppercase tracking-wider text-gray-500 max-md:flex-col max-md:gap-2">
          <div className="w-full text-left">
            {currentTab === "general" ? (
              <Trans id="create.leaderboard.user">User</Trans>
            ) : (
              <Trans id="create.leaderboard.creator">Creator</Trans>
            )}
          </div>

          <div className="flex items-center gap-16 max-md:gap-3">
            <div className="text-left">
              <Trans id="create.leaderboard.points">Points</Trans>
            </div>
            <div className="text-right max-md:w-full">
              <Trans id="create.leaderboard.prize">Prize</Trans>
            </div>
            <div className="text-end">
              <Trans id="create.leaderboard.rank">Rank</Trans>
            </div>
          </div>
        </div>
        {currentTab === "creator" && (
          <div className="w-full min-w-full border-spacing-8">
            {haveUsedCode &&
              perticipants.length === 0 &&
              perticipants.map((item, index) => (
                <ParticipantEntry
                  key={index}
                  index={index}
                  item={item}
                  prizeDistribution={prizeDistribution}
                />
              ))}

            {!haveUsedCode && (
              <div className="flex w-full items-center justify-center py-4 text-light-5 ">
                <span>
                  <Trans id="create.leaderboard.useCode">
                    Use a creator code to support your favorite creator!
                  </Trans>
                </span>
              </div>
            )}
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
