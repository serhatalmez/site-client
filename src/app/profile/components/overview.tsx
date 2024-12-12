"use client";
import React from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";

import OverviewConnectAccounts from "./overview-connect-accounts";
import OverviewProfile from "./overview-profile";
import OverviewSettings from "./overview-settings";
import OverviewStatistics from "./overview-statistics";

const Overview = () => {
  const { me, volume } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      volume: state.volume,
    })),
  );

  return (
    <>
      {me && (
        <div className="flex flex-col gap-4">
          <OverviewProfile me={me} />
          <OverviewStatistics />
          {/* <OverviewConnectAccounts /> */}
          <OverviewSettings me={me} volume={volume} />
        </div>
      )}
    </>
  );
};

export default Overview;
