"use client";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";

import OverviewConnectAccounts from "./overview-connect-accounts";
import OverviewProfile from "./overview-profile";
import OverviewSettings from "./overview-settings";
import OverviewStatistics from "./overview-statistics";

const Overview = () => {
  const router = useRouter();

  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  useEffect(() => {
    if (!me) {
      router.push("/");
    }
  }, [me]);

  return (
    <>
      {me && (
        <div className="flex flex-col gap-4">
          <OverviewProfile me={me} />
          <OverviewStatistics />
          <OverviewSettings me={me} />
          <OverviewConnectAccounts me={me} />
        </div>
      )}
    </>
  );
};

export default Overview;
