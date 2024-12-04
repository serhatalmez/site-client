"use client";

import { CaseInspector } from "@/components/modals/case-inspector";
import { InspectRewardCard } from "@/components/modals/instpect-reward-case";
import { OpenRewardCase } from "@/components/modals/open-rewards-case";
import { RewardContextProvider } from "@/contexts/RewardsContext/RewardsContext";

import Rewards from "./components/rewards";

const RewardPage = () => {
  return (
    <RewardContextProvider>
      ;
      <InspectRewardCard />
      <OpenRewardCase />
      <CaseInspector />
      <Rewards />
    </RewardContextProvider>
  );
};

export default RewardPage;
