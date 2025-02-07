import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { cn } from "@/lib/utils";
import { rankToGradient } from "@/utils/role-to-color";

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
    topics: ["Exclusive Senator Case", "15% Rakeback Case", "Tailored Bonuses"],
  },
  {
    id: "amethyst",
    name: "Amethyst",
    imageUrl: "https://cdn.csgold.bet/assets/v2/ICONS/amethyst.webp",
    xpAmount: 40000000,
    topics: [
      "Exclusive Amethyst Case",
      "15% Rakeback Case",
      "24/7 VIP Host",
      "Tailored Bonuses",
      "Custom Lossback %",
    ],
  },
  {
    id: "emperor",
    name: "Emperor",
    imageUrl: "https://cdn.csgold.bet/assets/v2/ICONS/emperor.webp",
    xpAmount: 300000000,
    topics: [
      "Exclusive Emperor Case",
      "20% Rakeback Case",
      "24/7 VIP Host",
      "Tailored Bonuses",
      "Custom Lossback %",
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
        `relative overflow-hidden w-full rounded pl-1 bg-gradient-to-r ${rankToGradient(rank.id)} via-transparent via-20% `,
      )}
    >
      <div
        className={cn(
          `absolute -left-24 size-56 bg-gradient-to-r ${rankToGradient(rank.id)} opacity-30 blur-3xl z-10`,
        )}
      />
      <div className="z-30 flex size-full flex-col gap-6 rounded bg-dark-secondary px-6 py-5 shadow-dark-secondary-box">
        <div className="flex w-full flex-col items-center gap-2">
          <div className="flex w-full items-center gap-2">
            <Image
              src={rank.imageUrl}
              alt={rank.name}
              width={26}
              height={30}
              className="h-14 w-12"
            />
            <span className="text-lg font-medium">{rank.name}</span>
          </div>
          <div className="flex w-full flex-col gap-0.5">
            <div className="flex w-full items-center gap-2">
              <span className="text-xl font-semibold"></span>
            </div>
            <div className="text-foreground">
              {rank.xpAmount >= 1000000
                ? `${(rank.xpAmount / 1000000).toFixed(1)}M XP`
                : rank.xpAmount >= 1000
                  ? `${(rank.xpAmount / 1000).toFixed(1)}k XP`
                  : `${rank.xpAmount} XP`}
            </div>
          </div>
        </div>
        <div className="flex w-full flex-col gap-4">
          {rank.topics.map((topic, index) => (
            <div key={index} className="flex items-center gap-1.5">
              <Icons.Checkbox className="text-xl text-gold-main" />
              <span className="text-sm">{topic}</span>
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
        <div className="flex flex-col gap-6">
          <div className="text-2xl font-semibold">
            Enjoy Premier Rewards at CSGOLD!
          </div>
          <div className="text-lg leading-5 text-foreground lg:w-1/2">
            Tailored to suit players of all types, our program allows you to
            progress through levels and unlock daily, weekly, and monthly cases.
          </div>
          <Button
            className="w-fit"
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
          <div className="flex items-center gap-2 text-2xl font-semibold">
            <Icons.Rank className="mt-1" />
            <div>Ranking System</div>
          </div>
          <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-4">
            {RANK_DATA.map((rank) => (
              <RankCard key={rank.id} rank={rank} />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-2 text-2xl font-semibold">
            <Icons.Rank className="mt-1" />
            <div>The Advantages</div>
          </div>
          <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="flex size-full items-center gap-6 bg-dark-secondary px-6 py-5 shadow-dark-secondary-box">
              <Icons.Battles className="size-16" />
              <div className="flex flex-col">
                <div className="font-semibold text-white">
                  Always Here For You
                </div>
                <div className="text-sm text-foreground">
                  Our expert team stands ready at any hour, day or night, to
                  provide personalized assistance and ensure you have everything
                  you need for a seamless experience.
                </div>
              </div>
            </div>
            <div className="flex size-full items-center gap-6 bg-dark-secondary px-6 py-5 shadow-dark-secondary-box">
              <Icons.Battles className="size-16" />
              <div className="flex flex-col">
                <div className="font-semibold text-white">
                  Personal Concierge Service
                </div>
                <div className="text-sm text-foreground">
                  Enjoy premium treatment with your own dedicated host who will
                  curate special opportunities, exclusive events, and custom
                  promotions just for you.
                </div>
              </div>
            </div>
            <div className="flex size-full items-center gap-6 bg-dark-secondary px-6 py-5 shadow-dark-secondary-box">
              <Icons.Battles className="size-16" />
              <div className="flex flex-col">
                <div className="font-semibold text-white">
                  Hassle-Free Benefits
                </div>
                <div className="text-sm text-foreground">
                  Navigate and redeem your rewards with ease through our
                  streamlined platform, designed to deliver an exceptional user
                  experience that sets us apart.
                </div>
              </div>
            </div>
            <div className="flex size-full items-center gap-6 bg-dark-secondary px-6 py-5 shadow-dark-secondary-box">
              <Icons.Battles className="size-16" />
              <div className="flex flex-col">
                <div className="font-semibold text-white"> Bonuses</div>
                <div className="text-sm text-foreground">
                  Claim the industry&apos;s highest percentage bonuses, with our
                  market-leading rates that increase even further as you
                  progress through higher membership tiers on CSGOLD.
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
