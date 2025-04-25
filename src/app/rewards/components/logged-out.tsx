import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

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
interface RankInfo {
  id: string;
  name: string;
  imageUrl: string;
  xpAmount: number;
  topics: string[];
}

const RANK_DATA: RankInfo[] = [
  {
    id: "gladiator",
    name: "Gladiator",
    imageUrl: "https://cdn.csgold.bet/assets/v2/ICONS/gladiator.webp",
    xpAmount: 0,
    topics: ["Exclusive Gladiator Case", "15% Rakeback Case"],
  },
  {
    id: "archer",
    name: "Archer",
    imageUrl: "https://cdn.csgold.bet/assets/v2/ICONS/archer.webp",
    xpAmount: 58000,
    topics: ["Exclusive Archer Case", "15% Rakeback Case"],
  },
  {
    id: "centurion",
    name: "Centurion",
    imageUrl: "https://cdn.csgold.bet/assets/v2/ICONS/centurion.webp",
    xpAmount: 878000,
    topics: ["Exclusive Centurion Case", "15% Rakeback Case"],
  },
  {
    id: "senator",
    name: "Senator",
    imageUrl: "https://cdn.csgold.bet/assets/v2/ICONS/senator.webp",
    xpAmount: 9500000,
    topics: ["Exclusive Senator Case", "Previous Perks", "Tailored Bonuses"],
  },
  {
    id: "amethyst",
    name: "Amethyst",
    imageUrl: "https://cdn.csgold.bet/assets/v2/ICONS/amethyst.webp",
    xpAmount: 40000000,
    topics: ["Exclusive Amethyst Case", "Previous Perks", "VIP Perks"],
  },
  {
    id: "emperor",
    name: "Emperor",
    imageUrl: "https://cdn.csgold.bet/assets/v2/ICONS/emperor.webp",
    xpAmount: 300000000,
    topics: ["Exclusive Emperor Case", "Previous Perks", "VIP Perks"],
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
            <div className="font-semibold text-gray-extra-light">
              {rank.xpAmount >= 1000000
                ? `${(rank.xpAmount / 1000000).toFixed(1)}M XP to unlock`
                : rank.xpAmount >= 1000
                  ? `${(rank.xpAmount / 1000).toFixed(1)}k XP to unlock`
                  : `${rank.xpAmount} XP to unlock`}
            </div>
          </div>
          {rank.topics.map((topic, index) => (
            <div key={index} className="flex items-center gap-1.5">
              <Checkbox className="size-3 text-gray-extra-light" />
              <span className="text-sm text-gray-extra-light">{topic}</span>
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
    <div className="flex size-full items-center justify-center">
      <div className="main-padding mt-4 flex size-full flex-col gap-12 text-white">
        <div className="relative flex flex-col gap-6 rounded border border-white/5 bg-rewards-banner p-8">
          <div className="absolute bottom-0 left-0 hidden size-full md:block xl:h-[113%]">
            <div className="size-full bg-[url(https://cdn.csgold.bet/assets/v2/rewards/rewards-artwork.svg)] bg-contain bg-right bg-no-repeat"></div>
          </div>
          <div className="absolute -top-40 left-0 size-full md:hidden">
            <div className="size-full scale-75 bg-[url(https://cdn.csgold.bet/assets/v2/rewards/rewards-artwork-mobile.svg)] bg-contain bg-center bg-no-repeat"></div>
          </div>
          <div className="h-24 md:hidden"></div>
          <div className="z-50 text-2xl font-semibold">
            Enjoy Premier Rewards at CSGOLD!
          </div>
          <div className="z-50 text-lg leading-8 text-foreground lg:w-2/3">
            Tailored to suit players of all types, our program allows you to
            progress through levels and unlock daily, weekly, and monthly cases.
          </div>
          <Button
            className="w-full md:w-fit"
            size="md"
            onClick={() =>
              window
                .open(
                  `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/steam`,
                  "_self",
                )
                ?.focus()
            }
          >
            Get Started
          </Button>
        </div>
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xl font-semibold">
              <Rank className="mt-1 text-yellow-2" />
              <div>Ranking System</div>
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
            <div>The Advantages</div>
          </div>
          <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="flex size-full items-center gap-6 rounded border border-[#323849] bg-[#1E212B] p-6">
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <RewardsHere className="size-6 text-yellow-2" />
                  <div className="font-semibold text-white">
                    Always Here For You
                  </div>
                </div>
                <div className="text-sm text-foreground">
                  Our expert team stands ready at any hour, day or night, to
                  provide personalized assistance and ensure you have everything
                  you need for a seamless experience.
                </div>
              </div>
            </div>
            <div className="flex size-full items-center gap-6 rounded border border-[#323849] bg-[#1E212B] p-6">
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <RewardsMedal className="size-6 text-yellow-2" />
                  <div className="font-semibold text-white">
                    Personal Concierge Service
                  </div>
                </div>
                <div className="text-sm text-foreground">
                  Our expert team stands ready at any hour, day or night, to
                  provide personalized assistance and ensure you have everything
                  you need for a seamless experience.
                </div>
              </div>
            </div>
            <div className="flex size-full items-center gap-6 rounded border border-[#323849] bg-[#1E212B] p-6">
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <RewardsSparks className="size-6 text-yellow-2" />
                  <div className="font-semibold text-white">
                    Hassle-Free Benefits
                  </div>
                </div>
                <div className="text-sm text-foreground">
                  Our expert team stands ready at any hour, day or night, to
                  provide personalized assistance and ensure you have everything
                  you need for a seamless experience.
                </div>
              </div>
            </div>
            <div className="flex size-full items-center gap-6 rounded border border-[#323849] bg-[#1E212B] p-6">
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <RewardsBonuses className="size-6 text-yellow-2" />
                  <div className="font-semibold text-white">Bonuses</div>
                </div>
                <div className="text-sm text-foreground">
                  Our expert team stands ready at any hour, day or night, to
                  provide personalized assistance and ensure you have everything
                  you need for a seamless experience.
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
