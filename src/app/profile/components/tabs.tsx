"use client";

import { Tabs } from "@/components/tabs";

import Bets from "./bets";
import Overview from "./overview";
import Safety from "./safety";
import Transactions from "./transactions";
import Verification from "./verification";

const ProfileTabs = () => {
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

  const renderTabContent = (index: number) => {
    return <div className="mt-4 w-full">{tabContents[index]}</div>;
  };

  return (
    <Tabs
      tabs={tabs}
      showContent={false}
      tabsClassName="w-full"
      buttonClassName="text-sm"
      defaultIndex={0}
      renderContent={renderTabContent}
    />
  );
};

export default ProfileTabs;
