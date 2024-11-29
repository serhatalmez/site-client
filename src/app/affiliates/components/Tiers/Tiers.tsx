import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { Icons } from "@/constants/icons";
import { useAffiliatesContext } from "@/contexts/AffiliatesContext";
import { commafy } from "@/utils/commafy";

const TierList = [
  {
    name: "Rookie",
    icon: "/assets/v2/affiliates/tiers/tier1.svg",
    commission: "10%",
    wagered: 0,
    minimumReferrals: 0,
    minimumActiveReferrals: 0,
  },
  {
    name: "High Roller",
    icon: "/assets/v2/affiliates/tiers/tier1.svg",
    commission: "10%",
    wagered: 2000,
    minimumReferrals: 0,
    minimumActiveReferrals: 0,
  },
  {
    name: "Ace",
    icon: "/assets/v2/affiliates/tiers/tier1.svg",
    commission: "10%",
    wagered: 15000,
    minimumReferrals: 0,
    minimumActiveReferrals: 0,
  },
  {
    name: "Pit Boss",
    icon: "/assets/v2/affiliates/tiers/tier1.svg",
    commission: "10%",
    wagered: 50000,
    minimumReferrals: 0,
    minimumActiveReferrals: 0,
  },
  {
    name: "Jackpot",
    icon: "/assets/v2/affiliates/tiers/tier1.svg",
    commission: "10%",
    wagered: 250000,
    minimumReferrals: 0,
    minimumActiveReferrals: 0,
  },
  {
    name: "Legend of Luck",
    icon: "/assets/v2/affiliates/tiers/tier1.svg",
    commission: "10%",
    wagered: 1000000,
    minimumReferrals: 0,
    minimumActiveReferrals: 0,
  },
];

const Tiers = () => {
  const { affiliate } = useAffiliatesContext();

  return (
    <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-3">
      {TierList.map((tier, i) => (
        <div
          key={i}
          className={twMerge(
            "flex w-full flex-col items-center justify-center gap-2 rounded-md border border-gray-secondary bg-gray-main px-6 py-6 text-white/50",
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
            <div className="flex items-center gap-2">
              <Icons.Checkbox />
              <div className="text-sm">
                {tier.minimumActiveReferrals} Minimum Active Referrals
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export { TierList, Tiers };
