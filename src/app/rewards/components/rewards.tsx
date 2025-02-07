"use client";

import { Gift } from "lucide-react";
import Image from "next/image";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useShallow } from "zustand/react/shallow";

import CaseDisplay from "@/app/rewards/components/case-display";
import CreatorProgramFooter from "@/app/rewards/components/creator";
import RakebackSection from "@/app/rewards/components/rake-case";
import { Icons } from "@/constants/icons";
import { useRewardContext } from "@/contexts/RewardsContext/RewardsContext";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import ProgressBar from "./progress-bar";
import RankLevels from "./rank-levels";

const Rewards = () => {
  const [rakebackOpened, setRakebackOpened] = useState(false);
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const {
    fetchRakeCaseForUser,
    fetchRankcaseForUser,
    fetchKeysForUser,
    fetchRankCaseId,
  } = useRewardContext();

  const inspectRewardCaseModal = useModal(EModalType.INSPECT_REWARD_CASE);

  const rankInitialized = useRef(false);

  const levels = [
    "gladiator",
    "archer",
    "centurion",
    "senator",
    "amethyst",
    "emperor",
  ];

  const [currentRankCaseId, setCurrentRankCaseId] = useState<number | null>(
    null,
  );
  const [currentRankKeys, setCurrentRankKeys] = useState<number>(0);
  const [isLoadingRankData, setIsLoadingRankData] = useState(false);

  const [selectedRank, setSelectedRank] =
    useState<(typeof levels)[number]>("gladiator");
  const [currentRank, setCurrentRank] = useState("gladiator");
  const [nextRank, setNextRank] = useState("archer");
  const [progressRank, setProgressRank] = useState(0);
  const [nextTierXp, setNextTierXp] = useState(0);
  const [checkReload, setCheckReload] = useState(true);
  const [rakeValue, setRakeValue] = useState(0);

  useEffect(() => {
    const fetchRankData = async () => {
      try {
        const caseIdResponse = await fetchRankCaseId(selectedRank);
        setCurrentRankCaseId(caseIdResponse.data);

        const keyResponse = await fetchKeysForUser(caseIdResponse.data);
        setCurrentRankKeys(keyResponse.data);
      } catch {
        setCurrentRankCaseId(null);
        setCurrentRankKeys(0);
      } finally {
        setIsLoadingRankData(false);
      }
    };

    fetchRankData();
  }, [selectedRank, fetchRankCaseId, fetchKeysForUser]);

  useMemo(() => {
    if (me && !rankInitialized.current && checkReload) {
      setSelectedRank(
        me.currentLevel.Tier.toLowerCase() as (typeof levels)[number],
      );
      setCurrentRank(me.currentLevel.Tier.toLowerCase());
      setNextRank(me.nextTier.Tier.toLowerCase());
      setProgressRank(parseFloat(((me.xp / me.nextTier.XP) * 100).toFixed(2)));
      setNextTierXp(me.nextTier.XP - me.xp);
      rankInitialized.current = true;
      setCheckReload(false);
    }
  }, [checkReload, me]);

  const handlefetchRakeCaseForUser = useCallback(async () => {
    const response = await fetchRakeCaseForUser();
    if (response.success) {
      const rakeValue = response.data.rakeCase.price;
      setRakebackOpened(true);
      setRakeValue(rakeValue);
    }
  }, [fetchRakeCaseForUser]);

  useEffect(() => {
    handlefetchRakeCaseForUser();
  }, [handlefetchRakeCaseForUser]);

  useEffect(() => {
    handlefetchRakeCaseForUser();
  }, [handlefetchRakeCaseForUser]);

  const handleViewRakeCase = async () => {
    const response = await fetchRakeCaseForUser();
    inspectRewardCaseModal.openModal({
      response,
      rank: null,
      inspecting: true,
    });
  };
  const handleOpenRakeCase = async () => {
    const response = await fetchRakeCaseForUser();
    inspectRewardCaseModal.openModal({
      response,
      rank: null,
      inspecting: false,
    });
  };

  const handleViewRankCase = async () => {
    if (!isLoadingRankData && currentRankCaseId) {
      const response = await fetchRankcaseForUser(currentRankCaseId);
      inspectRewardCaseModal.openModal({
        response,
        rank: selectedRank,
        keys: currentRankKeys,
        inspecting: true,
      });
    }
  };

  const handleOpenRankCase = async () => {
    if (!isLoadingRankData && currentRankCaseId) {
      const response = await fetchRankcaseForUser(currentRankCaseId);
      inspectRewardCaseModal.openModal({
        response,
        rank: selectedRank,
        keys: currentRankKeys,
        inspecting: false,
      });
    }
  };

  const handleRankSelect = useCallback((level: string) => {
    setSelectedRank(level as (typeof levels)[number]);
  }, []);

  const isSelectedRankHigher = useCallback(
    (selected: string, current: string) => {
      return (
        levels.indexOf(selected.toLowerCase()) >
        levels.indexOf(current.toLowerCase())
      );
    },
    [],
  );

  if (isLoadingRankData) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="text-lg text-gray-400">Loading rewards...</div>
      </div>
    );
  }
  return (
    <div className="flex w-full items-center justify-center">
      <div className="main-padding w-full px-4">
        <div className="relative h-44 w-full overflow-hidden rounded border border-gray-secondary bg-gray-secondary shadow-dark-secondary-box">
          <div className="absolute inset-0 grid auto-rows-[2.5rem] grid-cols-[repeat(auto-fill,2.5rem)] gap-2">
            <div className="absolute inset-0 bg-gradient-to-t from-gray-main to-transparent" />
            {[...Array(200)].map((_, i) => (
              <Icons.CsgoldVector key={i} className="size-10 text-gray-700" />
            ))}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-main to-transparent" />
          </div>

          <div className="relative -top-6 flex w-full items-center justify-between p-4">
            <div className="flex flex-col gap-4">
              <span className="text-base text-gold-main">
                Welcome back, {me?.displayName}
              </span>
              <div className="flex items-center gap-3">
                <Gift className="size-6 text-gold-main" />
                <h2 className="text-2xl font-bold text-white">
                  Exclusive Rewards
                </h2>
              </div>
            </div>

            {/* Image container with relative positioning */}
            <div className="relative ml-auto">
              {/* Glow effect positioned relative to the container */}
              <div className="absolute left-36 top-1/2 h-12 w-24 -translate-x-1/2 -translate-y-1/2 bg-white blur-2xl" />

              {/* Image with responsive sizing */}
              <Image
                src="https://cdn.csgold.bet/assets/v2/rewards/exclusive_rewards_onlyagent.png"
                alt="agent"
                width={336}
                height={189}
                className="relative z-10 max-h-[189px] w-auto max-w-[336px] object-contain"
              />
            </div>
          </div>
        </div>
        <RankLevels
          selectedRank={selectedRank}
          onRankSelect={handleRankSelect}
          levels={levels}
        />
        <CaseDisplay
          selectedRank={selectedRank}
          currentRank={currentRank}
          handleInspectRankCase={handleViewRankCase}
          handleOpenRankCase={handleOpenRankCase}
          isSelectedRankHigher={isSelectedRankHigher}
          keys={currentRankKeys}
        />
        <div className="h-4" />
        <div className="rounded-lg p-3">
          <ProgressBar
            progress={progressRank}
            currentRank={currentRank}
            nextRank={nextRank}
          />
          <div className=" flex flex-col items-center justify-between text-xs md:flex-row">
            <span className="mb-2 font-black text-foreground md:mb-0">
              Current Rank:{" "}
              <span className="text-white">
                {currentRank.toLocaleUpperCase()}
              </span>
            </span>
            <span>
              <span className="text-gold-main">{nextTierXp} xp </span>
              <span className="text-white">missing to </span>
              <span className="text-gold-main">{nextRank.toUpperCase()} </span>
            </span>
          </div>
        </div>
        <div className="h-8" />
        <CreatorProgramFooter />
        <div className="h-16" />
        <RakebackSection
          handleOpenRakeCase={handleOpenRakeCase}
          handleViewRakeCase={handleViewRakeCase}
          value={rakeValue}
        />
        <div className="h-36" />
      </div>
    </div>
  );
};
export default Rewards;
