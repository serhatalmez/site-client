"use client";

import { Trans } from "@lingui/react/macro";
import { useState } from "react";

import Referrals from "@/app/affiliates/components/referrals";
import Tiers from "@/app/affiliates/components/tiers";
import { Tabs } from "@/components/tabs";
import type { IAffiliate } from "@/features/affiliates/types";
import type { IUser } from "@/features/user/types";
import Eye from "@/icons/eye.svg";
import Rank from "@/icons/rank.svg";
import Users from "@/icons/users.svg";
import { cn } from "@/lib/utils";

import OverviewMain from "./overview-main";

const Overview = ({ me, affiliate }: { me: IUser; affiliate: IAffiliate }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const tabs = [
    {
      name: <Trans id="referrals.overview">Overview</Trans>,
      icon: Eye,
      content: <OverviewMain me={me} affiliate={affiliate} />,
      id: "overview",
    },
    {
      name: <Trans id="referrals.tiers">Tiers</Trans>,
      icon: Rank,
      content: <Tiers affiliate={affiliate} />,
      id: "tiers",
    },
    {
      name: <Trans id="referrals.referrals">Referrals</Trans>,
      icon: Users,
      content: <Referrals />,
      id: "referrals",
    },
  ];

  return (
    <div className="main-padding flex w-full flex-col gap-3">
      <Tabs
        tabs={tabs}
        currentIndex={selectedIndex}
        onTabChange={setSelectedIndex}
        containerClassName="w-full"
        mode="vertical"
      />
    </div>
  );
};

export default Overview;
