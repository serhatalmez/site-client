import { Trans } from "@lingui/react/macro";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";
import Advantages from "@/icons/advantages.svg";
import Checkbox from "@/icons/check.svg";
import Rank from "@/icons/rank.svg";
import RewardsBonuses from "@/icons/rewards_bonuses.svg";
import RewardsHere from "@/icons/rewards_here.svg";
import RewardsMedal from "@/icons/rewards_medal.svg";
import RewardsSparks from "@/icons/rewards_sparks.svg";
import { cn } from "@/lib/utils";
import { rankToColor } from "@/utils/role-to-color";

import LoggedOutBanner from "./logged-out-banner";
interface RankInfo {
  id: string;
  name: string;
  imageUrl: string;
  xpAmount: number;
  topics: string[] | React.ReactNode[];
}

const RANK_DATA: RankInfo[] = [
  {
    id: "gladiator",
    name: "Gladiator",
    imageUrl: "/assets/gladiator.webp",
    xpAmount: 0,
    topics: [
      <Trans key="gladiator-case" id="rewards.ranks.gladiator.case">
        Exclusive Gladiator Case
      </Trans>,
      <Trans key="gladiator-rakeback" id="rewards.ranks.gladiator.rakeback">
        15% Rakeback Case
      </Trans>,
    ],
  },
  {
    id: "archer",
    name: "Archer",
    imageUrl: "/assets/archer.webp",
    xpAmount: 58000,
    topics: [
      <Trans key="archer-case" id="rewards.ranks.archer.case">
        Exclusive Archer Case
      </Trans>,
      <Trans key="archer-rakeback" id="rewards.ranks.archer.rakeback">
        15% Rakeback Case
      </Trans>,
    ],
  },
  {
    id: "centurion",
    name: "Centurion",
    imageUrl: "/assets/centurion.webp",
    xpAmount: 878000,
    topics: [
      <Trans key="centurion-case" id="rewards.ranks.centurion.case">
        Exclusive Centurion Case
      </Trans>,
      <Trans key="centurion-rakeback" id="rewards.ranks.centurion.rakeback">
        15% Rakeback Case
      </Trans>,
    ],
  },
  {
    id: "senator",
    name: "Senator",
    imageUrl: "/assets/senator.webp",
    xpAmount: 9500000,
    topics: [
      <Trans key="senator-case" id="rewards.ranks.senator.case">
        Exclusive Senator Case
      </Trans>,
      <Trans key="senator-previous" id="rewards.ranks.senator.previous">
        Previous Perks
      </Trans>,
      <Trans key="senator-bonuses" id="rewards.ranks.senator.bonuses">
        Tailored Bonuses
      </Trans>,
    ],
  },
  {
    id: "amethyst",
    name: "Amethyst",
    imageUrl: "/assets/amethyst.webp",
    xpAmount: 40000000,
    topics: [
      <Trans key="amethyst-case" id="rewards.ranks.amethyst.case">
        Exclusive Amethyst Case
      </Trans>,
      <Trans key="amethyst-previous" id="rewards.ranks.amethyst.previous">
        Previous Perks
      </Trans>,
      <Trans key="amethyst-vip" id="rewards.ranks.amethyst.vip">
        VIP Perks
      </Trans>,
    ],
  },
  {
    id: "emperor",
    name: "Emperor",
    imageUrl: "/assets/emperor.webp",
    xpAmount: 300000000,
    topics: [
      <Trans key="emperor-case" id="rewards.ranks.emperor.case">
        Exclusive Emperor Case
      </Trans>,
      <Trans key="emperor-previous" id="rewards.ranks.emperor.previous">
        Previous Perks
      </Trans>,
      <Trans key="emperor-vip" id="rewards.ranks.emperor.vip">
        VIP Perks
      </Trans>,
    ],
  },
];

// RankCard Component
interface RankCardProps {
  rank: RankInfo;
}

const RankCard = ({ rank }: RankCardProps) => {
  return (
    <div
      className={cn(
        `relative overflow-hidden w-72 min-w-72 flex flex-col gap-4 rounded`,
      )}
    >
      <div className="flex h-8 w-full">
        <div className="flex w-full items-center gap-3">
          <Image src={rank.imageUrl} alt={rank.name} width={26} height={30} />
          <div className="h-1.5 w-full rounded-full bg-[#272C3A]"></div>
        </div>
      </div>
      <div
        className="flex size-full flex-col gap-6 rounded border border-[#323849] p-6"
        style={{
          background: `radial-gradient(50% 65% at 0% 0%, ${rankToColor(rank.id)} 10%, #1E212B 100%)`,
        }}
      >
        <div className="flex w-full flex-col items-center gap-2">
          <div className="flex w-full flex-col gap-0.5">
            <div className="flex w-full items-center gap-2">
              <span className="text-lg font-medium">{rank.name}</span>
            </div>
          </div>
        </div>
        <div className="flex w-full flex-col gap-4">
          <div className="mb-1 flex items-center gap-1.5">
            {/* TODO: Add Icons.TierLocked after Affiliates Push  */}
            <div className="font-semibold text-light-3">
              {(() => {
                let displayXP;
                if (rank.xpAmount >= 1000000) {
                  const value = rank.xpAmount / 1000000;
                  displayXP =
                    value % 1 === 0
                      ? `${value.toFixed(0)}M`
                      : `${value.toFixed(1)}M`;
                } else if (rank.xpAmount >= 1000) {
                  const value = rank.xpAmount / 1000;
                  displayXP =
                    value % 1 === 0
                      ? `${value.toFixed(0)}k`
                      : `${value.toFixed(1)}k`;
                } else {
                  displayXP = rank.xpAmount.toString();
                }
                return (
                  <>
                    {displayXP} XP{" "}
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
  return (
    <div className=" main-padding size-full min-h-screen w-full items-center justify-center">
      <div className=" my-2 flex size-full w-full flex-col gap-12 text-white">
        <div className="flex flex-col gap-12 text-white">
          <LoggedOutBanner />
        </div>
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xl font-semibold">
              <Rank className="mt-1 text-yellow-2" />
              <div>
                <Trans id="rewards.ranks.title.1">Ranking System</Trans>
              </div>
            </div>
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
            {RANK_DATA.map((rank) => (
              <RankCard key={rank.id} rank={rank} />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-2 text-xl font-semibold">
            <Advantages className="mt-1 text-yellow-2" />
            <div>
              <Trans id="rewards.ranks.title.2">The Advantages</Trans>
            </div>
          </div>
          <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="flex size-full items-center gap-6 rounded border border-[#323849] bg-[#1E212B] p-6">
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <RewardsHere className="size-6 text-yellow-2" />
                  <div className="font-semibold text-white">
                    <Trans id="rewards.ranks.title.3">
                      Always Here For You
                    </Trans>
                  </div>
                </div>
                <div className="text-sm text-foreground">
                  <Trans id="rewards.ranks.description.1">
                    Our expert team stands ready at any hour, day or night, to
                    provide personalized assistance and ensure you have
                    everything you need for a seamless experience.
                  </Trans>
                </div>
              </div>
            </div>
            <div className="flex size-full items-center gap-6 rounded border border-[#323849] bg-[#1E212B] p-6">
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <RewardsMedal className="size-6 text-yellow-2" />
                  <div className="font-semibold text-white">
                    <Trans id="rewards.ranks.title.4">
                      Personal Concierge Service
                    </Trans>
                  </div>
                </div>
                <div className="text-sm text-foreground">
                  <Trans id="rewards.ranks.description.2">
                    Our expert team stands ready at any hour, day or night, to
                    provide personalized assistance and ensure you have
                    everything you need for a seamless experience.
                  </Trans>
                </div>
              </div>
            </div>
            <div className="flex size-full items-center gap-6 rounded border border-[#323849] bg-[#1E212B] p-6">
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <RewardsSparks className="size-6 text-yellow-2" />
                  <div className="font-semibold text-white">
                    <Trans id="rewards.ranks.title.5">
                      Hassle-Free Benefits
                    </Trans>
                  </div>
                </div>
                <div className="text-sm text-foreground">
                  <Trans id="rewards.ranks.description.3">
                    Our expert team stands ready at any hour, day or night, to
                    provide personalized assistance and ensure you have
                    everything you need for a seamless experience.
                  </Trans>
                </div>
              </div>
            </div>
            <div className="flex size-full items-center gap-6 rounded border border-[#323849] bg-[#1E212B] p-6">
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <RewardsBonuses className="size-6 text-yellow-2" />
                  <div className="font-semibold text-white">
                    <Trans id="rewards.ranks.title.6">Bonuses</Trans>
                  </div>
                </div>
                <div className="text-sm text-foreground">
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
      </div>
    </div>
  );
};

export default RewardsLoggedOut;
