"use client";

import { Trans } from "@lingui/react/macro";
import { useState } from "react";

import Tiers from "@/app/affiliates/components/tiers";
import { Tabs } from "@/components/tabs";
import type { IAffiliate } from "@/features/affiliates/types";
import type { FullUser } from "@/features/user/types";
import Affiliates from "@/icons/affiliates.svg";
import TiersIcon from "@/icons/tiers.svg";
import OverviewMain from "./overview-main";

const Overview = ({
  me,
  affiliate,
}: {
  me: FullUser;
  affiliate: IAffiliate;
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const tabs = [
    {
      name: <Trans id="referrals.overview">Overview</Trans>,
      icon: Affiliates,
      content: <OverviewMain me={me} affiliate={affiliate} />,
      id: "overview",
    },
    {
      name: <Trans id="referrals.tiers">Tiers</Trans>,
      icon: TiersIcon,
      content: <Tiers affiliate={affiliate} />,
      id: "tiers",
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
