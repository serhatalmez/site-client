import type { IAffiliate } from "@/features/affiliates/types";

import AffiliateFAQ from "./affiliate-faq";
import TierCard from "./tier-card";

interface TierProps {
  name: string;
  icon: string;
  commission: string;
  wagered: number;
  minimumReferrals: number;
}

const TierList: TierProps[] = [
  {
    name: "Tier 1",
    icon: "assets/affiliates/tiers/Tier1.png",
    commission: "3%",
    wagered: 0,
    minimumReferrals: 1,
  },
  {
    name: "Tier 2",
    icon: "assets/affiliates/tiers/Tier2.png",
    commission: "4%",
    wagered: 5000,
    minimumReferrals: 5,
  },
  {
    name: "Tier 3",
    icon: "assets/affiliates/tiers/Tier3.png",
    commission: "5%",
    wagered: 20000,
    minimumReferrals: 5,
  },
  {
    name: "Tier 4",
    icon: "assets/affiliates/tiers/Tier4.png",
    commission: "6%",
    wagered: 50000,
    minimumReferrals: 10,
  },
  {
    name: "Tier 5",
    icon: "assets/affiliates/tiers/Tier5.png",
    commission: "7%",
    wagered: 100000,
    minimumReferrals: 10,
  },
  {
    name: "Tier 6",
    icon: "assets/affiliates/tiers/Tier6.png",
    commission: "8%",
    wagered: 250000,
    minimumReferrals: 15,
  },
  {
    name: "Tier 7",
    icon: "assets/affiliates/tiers/Tier7.png",
    commission: "9%",
    wagered: 500000,
    minimumReferrals: 15,
  },
  {
    name: "Tier 8",
    icon: "assets/affiliates/tiers/Tier8.png",
    commission: "10%",
    wagered: 1000000,
    minimumReferrals: 20,
  },
];

export default function Tiers({ affiliate }: { affiliate: IAffiliate | null }) {
  // const { affiliate } = useAffiliatesStore();

  // const [affiliate, setAffiliate] = useState({});

  // const affiliate = {
  //   level: 1,
  //   levelName: "Rookie",
  //   commission: 5,
  //   wagered: 0,
  //   minimumReferrals: 10,
  // }

  return (
    <div className="flex flex-col gap-8">
      <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
        {TierList.map((tier, i) => (
          <TierCard
            key={i}
            tier={tier}
            locked={affiliate ? affiliate.level - 1 < i : true}
          />
        ))}
      </div>
      <AffiliateFAQ />
    </div>
  );
}

export { TierList };
export type { TierProps };

