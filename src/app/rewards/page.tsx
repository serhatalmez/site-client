"use client";

import { RewardContextProvider } from "@/contexts/RewardsContext/RewardsContext";

import Rewards from "./rewards";

const RewardPage = () => {
  return (
    <RewardContextProvider>
      <Rewards />
    </RewardContextProvider>
  );
};

export default RewardPage;
