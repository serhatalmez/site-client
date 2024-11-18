"use client";

import { RewardContextProvider } from "@/contexts/RewardsContext/RewardsContext";

import Rewards from "./rewards";
import { CaseInspector } from "@/components/Modals/CaseInspector";
import { OpenRewardCase } from "@/components/Modals/OpenRewardCase";

const RewardPage = () => {
  return (
    <RewardContextProvider>
      ;
      <OpenRewardCase />
      <CaseInspector />
      <Rewards />
    </RewardContextProvider>
  );
};

export default RewardPage;
