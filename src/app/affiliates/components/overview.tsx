"use client";

import { Trans } from "@lingui/react/macro";
import { useState } from "react";

import Referrals from "@/app/affiliates/components/referrals";
import Tiers from "@/app/affiliates/components/tiers";
import { Button } from "@/components/ui/button";
import type { IAffiliate } from "@/features/affiliates/types";
import type { IUser } from "@/features/user/types";
import Eye from "@/icons/eye.svg";
import Rank from "@/icons/rank.svg";
import Users from "@/icons/users.svg";
import { cn } from "@/lib/utils";

import OverviewMain from "./overview-main";

const Overview = ({ me, affiliate }: { me: IUser; affiliate: IAffiliate }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const handleTabChange = (index: number) => {
    setSelectedIndex(index);
  };

  const tabs = [
    {
      name: <Trans id="referrals.overview">Overview</Trans>,
      icon: <Eye />,
      component: <OverviewMain me={me} affiliate={affiliate} />,
    },
    {
      name: <Trans id="referrals.tiers">Tiers</Trans>,
      icon: <Rank />,
      component: <Tiers affiliate={affiliate} />,
    },
    {
      name: <Trans id="referrals.referrals">Referrals</Trans>,
      icon: <Users />,
      component: <Referrals />,
    },
  ];

  return (
    <div className="main-padding flex w-full flex-col gap-3">
      <div className="relative flex w-full flex-wrap gap-2 overflow-hidden ">
        <div className="relative flex flex-wrap gap-2 overflow-hidden rounded-md bg-dark-2 p-1 pb-1.5">
          {tabs.map((tab, index) => (
            <Button
              key={index}
              className={cn(
                "relative z-10 h-9 gap-1.5 px-6 transition-colors duration-100 ease-out flex-grow font-bold",
              )}
              onClick={() => handleTabChange(index)}
              variant={index === selectedIndex ? "default" : "ghost"}
              size="sm"
            >
              {
                <span className="transition-transform duration-150 ease-in-out group-hover:scale-110">
                  {tab.icon}
                </span>
              }
              <span>{tab.name}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex w-full pt-1">{tabs[selectedIndex].component}</div>
    </div>
  );
};

export default Overview;
