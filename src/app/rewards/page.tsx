"use client";

import { RewardContextProvider } from "@/contexts/RewardsContext/RewardsContext";

import Rewards from "./rewards";
import { CaseInspector } from "@/components/Modals/CaseInspector";
import { OpenRewardCase } from "@/components/Modals/OpenRewardCase";
import { InspectRewardCard } from "@/components/Modals/InspectRewardCase";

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
