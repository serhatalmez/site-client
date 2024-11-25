"use client";

import { CaseInspector } from "@/components/Modals/CaseInspector";
import { InspectRewardCard } from "@/components/Modals/InspectRewardCase";
import { OpenRewardCase } from "@/components/Modals/OpenRewardCase";
import { RewardContextProvider } from "@/contexts/RewardsContext/RewardsContext";

import Rewards from "./rewards";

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
