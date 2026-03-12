import { Trans } from "@lingui/react/macro";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";
import { levelData } from "@/features/app/constants/level";
import Advantages from "@/icons/advantages.svg";
import Checkbox from "@/icons/check.svg";
import Rank from "@/icons/rank.svg";
import RewardsBonuses from "@/icons/rewards_bonuses.svg";
import RewardsHere from "@/icons/rewards_here.svg";
import RewardsMedal from "@/icons/rewards_medal.svg";
import RewardsSparks from "@/icons/rewards_sparks.svg";
import { cn } from "@/lib/utils";
import type { LevelInfo, LevelTier } from "@/types/level";
import { rankToColor } from "@/utils/role-to-color";

import CreatorProgramBanner from "./footer";
import LoggedOutBanner from "./logged-out-banner";
interface RankInfo {
  id: string;
  name: string;
  imageUrl: string;
  xpAmount: number;
  topics: string[] | React.ReactNode[];
}

const rank_perks: Record<string, React.ReactNode[]> = {
  iron: [
    <Trans key="iron-rakeback" id="rewards.ranks.iron.rakeback">
      15% Rakeback Case
    </Trans>,
    <Trans key="iron-daily-case" id="rewards.ranks.iron.daily_case">
      Daily Case
    </Trans>,
  ],
  platinum: [
    <Trans key="platinum-bonuses" id="rewards.ranks.platinum.bonuses">
      Tailored Bonuses
    </Trans>,
  ],
  emerald: [
    <Trans key="emerald-vip" id="rewards.ranks.emerald.vip">
      VIP Perks
    </Trans>,
  ],
};

// RankCard Component
interface RankCardProps {
  rank: RankInfo;
}

const RankCard = ({ rank }: RankCardProps) => {
  return (
    <div
      className={cn(
        `relative overflow-hidden w-72 min-w-72 flex flex-col gap-4 rounded-sm`,
      )}
    >
      <div className="flex h-8 w-full">
        <div className="flex w-full items-center gap-3">
          <Image src={rank.imageUrl} alt={rank.name} width={26} height={30} />
          <div className="h-1.5 w-full rounded-full bg-[#272C3A]"></div>
        </div>
      </div>
      <div className="flex size-full flex-col gap-3 rounded-lg border border-white/5 bg-dark-1 p-6">
        <div className="flex w-full flex-col items-center gap-2">
          <div className="flex w-full flex-col gap-0.5">
            <div className="flex w-full items-center gap-2">
              <span className="text-lg font-medium">{rank.name}</span>
            </div>
          </div>
        </div>
        <div className="flex w-full flex-col gap-4">
          <div className="mb-1 flex items-center gap-1.5">
            <div className="text-sm font-semibold text-light-3">
              {(() => {
                let displayXP = rank.xpAmount / 100;
                return (
                  <>
                    {displayXP} Points{" "}
                    <Trans id="rewards.ranks.unlock">to unlock</Trans>
                  </>
                );
              })()}
            </div>
          </div>
          {rank.topics.map((topic, index) => (
            <div key={index} className="flex items-center gap-1.5">
              <Checkbox className="size-3 text-light-3" />
              <span className="text-sm text-light-3">{topic}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Main Component
const RewardsLoggedOut = () => {
  const rank_data: RankInfo[] = (() => {
    const tierMap = new Map<LevelTier, LevelInfo>();

    levelData.forEach((level) => {
      const existing = tierMap.get(level.tier);
      if (!existing || level.level < existing.level) {
        tierMap.set(level.tier, level);
      }
    });

    return Array.from(tierMap.values())
      .sort((a, b) => a.level - b.level)
      .map((level, index) => {
        const additionalPerks = rank_perks[level.tier.toLowerCase()] || [];
        const topics: React.ReactNode[] = [
          `Exclusive ${level.tier} Case`,
          ...(index > 0
            ? [
                <Trans key="previous-perks" id="rewards.ranks.previous">
                  Previous Perks
                </Trans>,
              ]
            : []),
          ...additionalPerks,
        ];

        return {
          id: level.tier.toLowerCase(),
          name: level.tier,
          imageUrl: `/assets/ranks/${level.level}.webp`,
          xpAmount: level.xp,
          topics,
        };
      });
  })();

  return (
    <div className="size-full min-h-screen w-full items-center justify-center">
      <div className="mt-4 flex size-full w-full flex-col gap-8 text-white">
        <LoggedOutBanner />
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold text-light-4">
              <Trans id="rewards.ranks.title.1">Ranking System</Trans>
            </h2>
            <div className="flex items-center gap-2">
              <Button
                variant={"secondary"}
                size={"sm-icon"}
                onClick={() => {
                  document.querySelector(".ranks-to-scroll")?.scrollBy({
                    left: -300,
                    behavior: "smooth",
                  });
                }}
              >
                <ChevronLeft className="size-5" />
              </Button>
              <Button
                variant={"secondary"}
                size={"sm-icon"}
                onClick={() => {
                  document.querySelector(".ranks-to-scroll")?.scrollBy({
                    left: 300,
                    behavior: "smooth",
                  });
                }}
              >
                <ChevronRight className="size-5" />
              </Button>
            </div>
          </div>
          <div className="ranks-to-scroll hide-scrollbar flex w-full gap-3 overflow-x-scroll">
            {rank_data.map((rank) => (
              <RankCard key={rank.id} rank={rank} />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="text-xs font-semibold text-light-4">
            <Trans id="rewards.ranks.title.2">Advantages</Trans>
          </h2>
          <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="flex size-full items-center gap-3 rounded-lg border border-white/5 bg-dark-1 p-4">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <RewardsHere className="size-5 text-light-1" />
                  <div className="font-semibold text-white">
                    <Trans id="rewards.ranks.title.3">
                      Always Here For You
                    </Trans>
                  </div>
                </div>
                <div className="text-xs font-medium text-light-3">
                  <Trans id="rewards.ranks.description.1">
                    Our expert team stands ready at any hour, day or night, to
                    provide personalized assistance and ensure you have
                    everything you need for a seamless experience.
                  </Trans>
                </div>
              </div>
            </div>
            <div className="flex size-full items-center gap-3 rounded-lg border border-white/5 bg-dark-1 p-4">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <RewardsMedal className="size-5 text-light-1" />
                  <div className="font-semibold text-white">
                    <Trans id="rewards.ranks.title.4">
                      Personal Concierge Service
                    </Trans>
                  </div>
                </div>
                <div className="text-xs font-medium text-light-3">
                  <Trans id="rewards.ranks.description.2">
                    Our expert team stands ready at any hour, day or night, to
                    provide personalized assistance and ensure you have
                    everything you need for a seamless experience.
                  </Trans>
                </div>
              </div>
            </div>
            <div className="flex size-full items-center gap-3 rounded-lg border border-white/5 bg-dark-1 p-4">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <RewardsSparks className="size-5 text-light-1" />
                  <div className="font-semibold text-white">
                    <Trans id="rewards.ranks.title.5">
                      Hassle-Free Benefits
                    </Trans>
                  </div>
                </div>
                <div className="text-xs font-medium text-light-3">
                  <Trans id="rewards.ranks.description.3">
                    Our expert team stands ready at any hour, day or night, to
                    provide personalized assistance and ensure you have
                    everything you need for a seamless experience.
                  </Trans>
                </div>
              </div>
            </div>
            <div className="flex size-full items-center gap-3 rounded-lg border border-white/5 bg-dark-1 p-4">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <RewardsBonuses className="size-5 text-light-1" />
                  <div className="font-semibold text-white">
                    <Trans id="rewards.ranks.title.6">Bonuses</Trans>
                  </div>
                </div>
                <div className="text-xs font-medium text-light-3">
                  <Trans id="rewards.ranks.description.4">
                    Our expert team stands ready at any hour, day or night, to
                    provide personalized assistance and ensure you have
                    everything you need for a seamless experience.
                  </Trans>
                </div>
              </div>
            </div>
          </div>
        </div>
        <CreatorProgramBanner />
      </div>
    </div>
  );
};

export default RewardsLoggedOut;
