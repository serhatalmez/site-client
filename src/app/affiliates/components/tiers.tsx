import type { IAffiliate } from "@/features/affiliates/types";

import { TierCard } from "./tier-card";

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
    <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-3">
      {TierList.map((tier, i) => (
        <TierCard
          key={i}
          tier={tier}
          locked={affiliate ? affiliate.level - 1 < i : true}
        />
      ))}
    </div>
  );
}

export { TierList };
export type { TierProps };
