"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

import { Tabs } from "@/components/tabs";

import Bets from "./bets";
import Overview from "./overview";
import Safety from "./safety";
import Transactions from "./transactions";
import Verification from "./verification";

const ProfileTabs = () => {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab")?.toLowerCase();

  const tabs = [
    { name: "Overview" },
    { name: "Transactions" },
    { name: "Plays" },
    { name: "User Safety" },
    { name: "Verification" },
  ];

  const tabContents = [
    <Overview key="overview" />,
    <Transactions key="transactions" />,
    <Bets key="bets" />,
    <Safety key="safety" />,
    <Verification key="verification" />,
  ];

  const defaultIndex = useMemo(() => {
    if (!tabParam) return 0;
    const normalized = tabParam === "kyc" ? "verification" : tabParam;
    const foundIndex = tabs.findIndex(
      (t) => t.name.toLowerCase().replace(/\s+/g, "-") === normalized,
    );
    return foundIndex !== -1 ? foundIndex : 0;
  }, [tabParam]);

  const renderTabContent = (index: number) => {
    return <div className="mt-4 w-full">{tabContents[index]}</div>;
  };

  return (
    <Tabs
      tabs={tabs}
      showContent={false}
      tabsClassName="w-full"
      buttonClassName="text-sm"
      defaultIndex={defaultIndex}
      renderContent={renderTabContent}
    />
  );
};

export default ProfileTabs;
