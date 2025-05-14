"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import type {
  Info,
  PrizePoolInfo,
  TPrizePoolType,
} from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import { fetchInfoUser, fetchRankcaseForUser } from "../api/rewards-api";
import CaseDisplay from "./case-display";
import CreatorProgramBanner from "./footer";
import RankCases from "./rank-cases";
import RewardsBanner from "./rewards-banner";

const Rewards = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const inspectRewardCaseModal = useModal(EModalType.INSPECT_REWARD_CASE);

  const rankInitialized = useRef(false);

  const levels = useMemo(
    () => [
      "gladiator",
      "archer",
      "centurion",
      "senator",
      "amethyst",
      "emperor",
    ],
    [],
  );

  const [rankCases, setRankCases] = useState<Info[]>([]);
  const [selectedRank, setSelectedRank] =
    useState<(typeof levels)[number]>("gladiator");

  const [rakeCases, setRakeCases] = useState<{
    daily?: PrizePoolInfo;
    weekly?: PrizePoolInfo;
    monthly?: PrizePoolInfo;
  }>({});

  const [rakeValue, setRakeValue] = useState(0);

  const fetchUserInfoData = useCallback(async () => {
    setIsLoading(true);
    const response = await fetchInfoUser();
    if (response.success) {
      setRankCases(response.data.rankCases);
      setRakeCases(response.data.rakeCases);

      if (response.data.rakeCases.daily?.rakeCase?.price) {
        setRakeValue(response.data.rakeCases.daily.rakeCase.price);
      }
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchUserInfoData();
  }, [fetchUserInfoData]);

  useMemo(() => {
    if (rankCases.length > 0 && me && !rankInitialized.current) {
      setSelectedRank(
        me.currentLevel.Tier.toLowerCase() as (typeof levels)[number],
      );
      rankInitialized.current = true;
    }
  }, [rankCases, me]);

  const getRankKeysMap = useCallback(() => {
    if (rankCases.length > 0) {
      const keysMap: Record<string, number> = {};

      rankCases.forEach((info) => {
        const rankName = info.name.toLowerCase();
        if (levels.includes(rankName as string)) {
          keysMap[rankName] = info.keysAmount || 0;
        }
      });

      return keysMap;
    }
    return {};
  }, [rankCases, levels]);

  const handleViewRakeCase = async (type: TPrizePoolType = "daily") => {
    const poolInfo = rakeCases[type];
    if (!poolInfo || !poolInfo.rakeCase) return;

    inspectRewardCaseModal.openModal({
      response: {
        success: true,
        data: {
          rakeCase: poolInfo.rakeCase,
          timer: poolInfo.timer,
          poolType: type,
        },
      },
      rank: null,
      inspecting: true,
    });
  };

  const handleOpenRakeCase = async (type: TPrizePoolType = "daily") => {
    const poolInfo = rakeCases[type];
    if (!poolInfo || !poolInfo.rakeCase) return;

    inspectRewardCaseModal.openModal({
      response: {
        success: true,
        data: {
          rakeCase: poolInfo.rakeCase,
          timer: poolInfo.timer,
          poolType: type,
        },
      },
      rank: null,
      inspecting: false,
    });
  };
  const handleViewRankCase = async (rankId?: string) => {
    const rankToUse = rankId || selectedRank;

    const rankCase = rankCases.find(
      (info) => info.name.toLowerCase() === rankToUse.toLowerCase(),
    );
    const caseId = rankCase?.id;
    if (!caseId) {
      return;
    }

    const response = await fetchRankcaseForUser(caseId);

    inspectRewardCaseModal.openModal({
      response,
      rank: rankToUse,
      keys: rankCase.keysAmount || 0,
      initialTimer: rankCase.timer,
      inspecting: true,
    });
  };

  const handleOpenRankCase = async (rankId?: string) => {
    const rankToUse = rankId || selectedRank;

    const rankCase = rankCases.find(
      (info) => info.name.toLowerCase() === rankToUse.toLowerCase(),
    );
    const caseId = rankCase?.id;
    if (!caseId) {
      return;
    }
    const response = await fetchRankcaseForUser(caseId);

    inspectRewardCaseModal.openModal({
      response,
      rank: rankToUse,
      keys: rankCase.keysAmount || 0,
      initialTimer: rankCase.timer,
      inspecting: false,
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="text-lg text-gray-400">Loading rewards...</div>
      </div>
    );
  }

  return (
    <div className="flex w-full items-center justify-center">
      <div className="main-padding w-full ">
        {me?.currentLevel && me?.nextLevel && (
          <RewardsBanner
            currentLevelInfo={me.currentLevel}
            nextLevelInfo={me.nextLevel}
            currentXP={me?.xp ?? 0}
            targetXP={me?.nextLevel?.XP ?? 0}
            username={me?.username ?? ""}
            userAvatarUrl={me?.avatar ?? ""}
          />
        )}

        <CaseDisplay
          handleInspectRakeCase={handleViewRakeCase}
          handleOpenRakeCase={handleOpenRakeCase}
          rakeCases={rakeCases}
        />

        <RankCases
          handleInspectCase={(rankId: string) => handleViewRankCase(rankId)}
          handleOpenCase={(rankId: string) => handleOpenRankCase(rankId)}
          userXP={me?.xp ?? 0}
          rankKeysData={getRankKeysMap()}
        />
        <CreatorProgramBanner />
      </div>
    </div>
  );
};

export default Rewards;
