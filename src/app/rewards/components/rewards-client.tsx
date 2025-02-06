"use client";

import { useShallow } from "zustand/react/shallow";

import { InspectRewardCard } from "@/components/modals/instpect-reward-case";
import { OpenRewardCase } from "@/components/modals/open-rewards-case";
import { RewardContextProvider } from "@/contexts/RewardsContext/RewardsContext";
import { useAppStore } from "@/features/app/store";

import RewardsLoggedOut from "../components/logged-out";
import Rewards from "../components/rewards";

const RewardClient = () => {
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  return (
    <RewardContextProvider>
      {me ? (
        <>
          <InspectRewardCard />
          <OpenRewardCase />
          <Rewards />
        </>
      ) : (
        <RewardsLoggedOut />
      )}
    </RewardContextProvider>
  );
};

export default RewardClient;
