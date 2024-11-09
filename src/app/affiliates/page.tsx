/* eslint-disable unused-imports/no-unused-imports */
"use client";

import { twMerge } from "tailwind-merge";

import { Overview } from "@/app/affiliates/components/Overview";
import { Referrals } from "@/app/affiliates/components/Referrals";
import { Tiers } from "@/app/affiliates/components/Tiers";
import {
  AffiliatesContextProvider,
  useAffiliatesContext,
} from "@/contexts/AffiliatesContext";
const AffiliatesPage = () => {
  const { selectedTab, setSelectedTab } = useAffiliatesContext();
  return (
    <div className="flex w-full flex-col gap-3 px-10 py-4">
      <div className="flex w-1/2 gap-3 py-2 text-white">
        <div
          className={twMerge(
            "flex cursor-pointer items-center justify-center rounded-md border border-gray-b bg-gray-05 px-12 py-1.5 hover:text-primary",
            selectedTab === "overview" && "border-primary text-primary",
          )}
          onClick={() => setSelectedTab("overview")}
        >
          Overview
        </div>
        <div
          className={twMerge(
            "flex cursor-pointer items-center justify-center rounded-md border border-gray-b bg-gray-05 px-12 py-1.5 hover:text-primary",
            selectedTab === "tiers" && "border-primary text-primary",
          )}
          onClick={() => setSelectedTab("tiers")}
        >
          Tiers
        </div>
        <div
          className={twMerge(
            "flex cursor-pointer items-center justify-center rounded-md border border-gray-b bg-gray-05 px-12 py-1.5 hover:text-primary",
            selectedTab === "referrals" && "border-primary text-primary",
          )}
          onClick={() => setSelectedTab("referrals")}
        >
          Referred Users
        </div>
      </div>
      <div className="size-full">
        {selectedTab === "overview" && <Overview />}
        {selectedTab === "tiers" && <Tiers />}
        {selectedTab === "referrals" && <Referrals />}
      </div>
    </div>
  );
};

const AffiliatesPageWrapper = () => {
  return (
    <AffiliatesContextProvider>
      <AffiliatesPage />
    </AffiliatesContextProvider>
  );
};

export default AffiliatesPageWrapper;
