"use client";

import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";

import RewardsLoggedOut from "../components/logged-out";
import Rewards from "../components/rewards";

const RewardClient = () => {
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  return <>{me ? <Rewards /> : <RewardsLoggedOut />}</>;
};

export default RewardClient;
