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
          <OverviewConnectAccounts />
          <OverviewSettings me={me} volume={volume} />
          {/* <div className="box-border flex flex-col items-center gap-4 p-4 border rounded-md size-full border-gray-secondary bg-gray-main">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center justify-center gap-3">
                <span className="font-medium">Notifications</span>
              </div>
            </div>
            <div className="w-full h-px bg-gray-17" />
            <div className="flex flex-col items-center justify-center w-full gap-4">
              <div className="flex items-center justify-between w-full h-8">
                <div className="flex items-center gap-3">
                  <span className="text-white/50">Email Notifications</span>
                </div>
                <div className="flex justify-end w-1/4">
                  <Switch checked={me?.emailNotifications} />
                </div>
              </div>
              <div className="flex items-center justify-between w-full h-8">
                <div className="flex items-center gap-3">
                  <span className="text-white/50">Push Notifications</span>
                </div>
                <div className="flex justify-end w-1/4">
                  <Switch checked={me?.pushNotifications} />
                </div>
              </div>
            </div>
          </div> */}
        </div>
      )}
    </>
  );
};

export default Overview;
