"use client";

import { Trans } from "@lingui/react/macro";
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
    { name: <Trans id="tab.overview">Overview</Trans> },
    { name: <Trans id="tab.transactions">Transactions</Trans> },
    { name: <Trans id="tab.plays">Plays</Trans> },
    { name: <Trans id="tab.user_safety">User Safety</Trans> },
    { name: <Trans id="tab.verification">Verification</Trans> },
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
      (t) => t.name.props.id.toLowerCase().replace(/\s+/g, "-") === normalized,
    );
    return foundIndex !== -1 ? foundIndex : 0;
  }, [tabParam]);

  const renderTabContent = (index: number) => {
    return <div className="w-full">{tabContents[index]}</div>;
  };

  return (
    <Tabs
      tabs={tabs}
      showContent={false}
      mode="vertical"
      tabsClassName="w-full"
      buttonClassName="text-sm"
      containerClassName="gap-6"
      defaultIndex={defaultIndex}
      renderContent={renderTabContent}
      variant="dark"
    />
  );
};

export default ProfileTabs;
