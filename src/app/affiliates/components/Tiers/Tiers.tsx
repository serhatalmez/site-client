import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { Icons } from "@/constants/icons";
import { useAffiliatesContext } from "@/contexts/AffiliatesContext";

const TierList = [
  {
    name: "Rookie",
    icon: "/assets/v2/affiliates/tiers/tier1.svg",
    commission: "10%",
    wagered: "0.00",
    minimumReferrals: 0,
    minimumActiveReferrals: 0,
  },
  {
    name: "High Roller",
    icon: "/assets/v2/affiliates/tiers/tier1.svg",
    commission: "10%",
    wagered: "10,000.00",
    minimumReferrals: 0,
    minimumActiveReferrals: 0,
  },
  {
    name: "Ace",
    icon: "/assets/v2/affiliates/tiers/tier1.svg",
    commission: "10%",
    wagered: "100,000.00",
    minimumReferrals: 0,
    minimumActiveReferrals: 0,
  },
  {
    name: "Pit Boss",
    icon: "/assets/v2/affiliates/tiers/tier1.svg",
    commission: "10%",
    wagered: "250,000.00",
    minimumReferrals: 0,
    minimumActiveReferrals: 0,
  },
  {
    name: "Jackpot",
    icon: "/assets/v2/affiliates/tiers/tier1.svg",
    commission: "10%",
    wagered: "500,000.00",
    minimumReferrals: 0,
    minimumActiveReferrals: 0,
  },
  {
    name: "Legend of Luck",
    icon: "/assets/v2/affiliates/tiers/tier1.svg",
    commission: "10%",
    wagered: "1,000,000.00",
    minimumReferrals: 0,
    minimumActiveReferrals: 0,
  },
];

const Tiers = () => {
  const { affiliate } = useAffiliatesContext();

  return (
    <div className="grid h-[82vh] grid-cols-3 gap-4">
      {TierList.map((tier, i) => (
        <div
          key={i}
          className={twMerge(
            "flex flex-col items-center justify-center gap-4 rounded-md border border-gray-b bg-dark-main px-5 py-5 text-white",
            affiliate?.level && i < affiliate?.level && "border-primary",
          )}
        >
          <div className="flex h-3/6 w-full flex-col gap-6 border-b border-gray-b">
            <div className="flex items-center gap-4">
              <div>
                <Image src={tier.icon} alt="tier" width={54} height={54} />
              </div>
              <div className="flex flex-col justify-center">
                <div className="text-lg text-white">{tier.name}</div>
                <div className="text-sm text-white/50">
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
              <div className="flex items-center gap-0.5">
                <Icons.Coin />
                <div className="text-sm">{tier.wagered}</div>
              </div>
            </div>
          </div>
          <div className="flex h-4/6 w-full flex-col justify-center gap-8">
            <div className="flex items-center gap-1 text-primary">
              <Icons.Checkbox />
              <div className="text-sm text-white">
                {tier.commission} Commission
              </div>
            </div>
            <div className="flex items-center gap-1 text-primary">
              <Icons.Checkbox />
              <div className="text-sm text-white">
                {tier.minimumReferrals} Minimum Referrals
              </div>
            </div>
            <div className="flex items-center gap-1 text-primary">
              <Icons.Checkbox />
              <div className="text-sm text-white">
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
