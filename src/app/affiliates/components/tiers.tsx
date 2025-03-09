import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { Icons } from "@/constants/icons";
import { useAffiliatesStore } from "@/features/affiliates/store";
import { commafy } from "@/utils/commafy";

interface TierProps {
  name: string;
  icon: string;
  commission: string;
  wagered: number;
  minimumReferrals: number;
  color: string;
  gradientColor: string;
}

const TierList: TierProps[] = [
  {
    name: "Rookie",
    icon: "https://cdn.csgold.bet/assets/v2/affiliates/tiers/rank-1.png",
    commission: "5%",
    wagered: 0,
    minimumReferrals: 10,
    color: "#D665FE",
    gradientColor: "#34283B",
  },
  {
    name: "High Roller",
    icon: "https://cdn.csgold.bet/assets/v2/affiliates/tiers/rank-2.png",
    commission: "10%",
    wagered: 2000,
    minimumReferrals: 10,
    color: "#FF8433",
    gradientColor: "#3B3028",
  },
  {
    name: "Ace",
    icon: "https://cdn.csgold.bet/assets/v2/affiliates/tiers/rank-3.png",
    commission: "15%",
    wagered: 15000,
    minimumReferrals: 10,
    color: "#5BADF9",
    gradientColor: "#283958",
  },
  {
    name: "Pit Boss",
    icon: "https://cdn.csgold.bet/assets/v2/affiliates/tiers/rank-4.png",
    commission: "20%",
    wagered: 50000,
    minimumReferrals: 10,
    color: "#7454FF",
    gradientColor: "#312243",
  },
  {
    name: "Jackpot",
    icon: "https://cdn.csgold.bet/assets/v2/affiliates/tiers/rank-5.png",
    commission: "25%",
    wagered: 250000,
    minimumReferrals: 10,
    color: "#FFC91A",
    gradientColor: "#312A22",
  },
  {
    name: "Legend of Luck",
    icon: "https://cdn.csgold.bet/assets/v2/affiliates/tiers/rank-6.png",
    commission: "30%",
    wagered: 1000000,
    minimumReferrals: 10,
    color: "#5C6EFF",
    gradientColor: "#222656",
  },
];

const Tiers = () => {
  const { affiliate } = useAffiliatesStore();

  return (
    <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-3">
      {TierList.map((tier, i) => (
        <div
          key={i}
          className={twMerge(
            "flex w-full flex-col items-center justify-center gap-2 rounded-md border border-gray-secondary bg-dark-secondary px-6 py-6 text-white/50",
            affiliate?.level && i < affiliate?.level - 1 && "border-white/30",
            affiliate?.level &&
              i === affiliate?.level - 1 &&
              "border-gold-main",
          )}
        >
          <div className="flex w-full flex-col gap-6 border-b border-gray-b pb-2">
            <div className="flex items-center gap-4">
              <div>
                <Image src={tier.icon} alt="tier" width={54} height={54} />
              </div>
              <div className="flex flex-col justify-center">
                <div className="text-lg text-white">{tier.name}</div>
                <div className="text-sm text-white">
                  {affiliate?.level && i < affiliate?.level
                    ? affiliate?.level === i + 1
                      ? "Current"
                      : "Unlocked"
                    : "Locked"}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <div className="text-sm">Wagered:</div>
              <div className="flex items-center gap-1">
                <Icons.Coin />
                <div className="text-sm">{commafy(tier.wagered)}</div>
              </div>
            </div>
          </div>
          <div className="flex w-full flex-col justify-center gap-4">
            <div className="flex items-center gap-2">
              <Icons.Checkbox />
              <div className="text-sm">{tier.commission} Commission</div>
            </div>
            <div className="flex items-center gap-2">
              <Icons.Checkbox />
              <div className="text-sm">
                {tier.minimumReferrals} Minimum Referrals
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export { TierList, Tiers };
export type { TierProps };
