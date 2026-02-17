"use client";

import { CancelledError, useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useShallow } from "zustand/react/shallow";

import { levelData } from "@/features/app/constants/level";
import { useAppStore } from "@/features/app/store";
import type { LevelCase } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Cases from "@/icons/cases.svg";
import { cn } from "@/lib/utils";
import {
  transformRakeCaseForModal,
  transformRankCaseForModal,
  transformDailyCaseAPIForModal,
} from "@/utils/rewards-data-transform";
import { settings } from "@/utils/settings";

import {
  fetchInfoUser,
  fetchRankcaseForUser,
  fetchDailyCaseForUser,
} from "@/features/rewards/domain";
import type { DailyCaseRiskType } from "@/features/battles/types";
import DailyCasesDisplay from "./case-display";
import CreatorProgramBanner from "./footer";
import Rakeback from "./rakeback";
import LevelCases from "./rank-cases";
import RewardsBanner from "./rewards-banner";
import { CoinDisplayer } from "@/components/coin-displayer";

const Rewards = () => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const inspectRewardCaseModal = useModal(EModalType.INSPECT_REWARD_CASE);

  const levels = useMemo(() => {
    return [...new Set(levelData.map((level) => level.tier.toLowerCase()))];
  }, []);

  const { data: userInfo, isLoading } = useQuery({
    queryKey: ["userInfo"],
    queryFn: fetchInfoUser,
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    const handleWindowBlur = () => {
      if (inspectRewardCaseModal.isOpen) {
        inspectRewardCaseModal.closeModal();
      }
    };

    window.addEventListener("blur", handleWindowBlur);

    return () => {
      window.removeEventListener("blur", handleWindowBlur);
    };
  }, [inspectRewardCaseModal]);

  const getRankKeysMap = useCallback(() => {
    if (userInfo?.data?.levelCases && userInfo.data.levelCases.length > 0) {
      const keysMap: Record<string, number> = {};

      userInfo.data.levelCases.forEach((info) => {
        const rankName = info.case.name.toLowerCase();
        if (levels.includes(rankName as string)) {
          keysMap[rankName] = info.keysAmount || 0;
        }
      });

      return keysMap;
    }
    return {};
  }, [userInfo, levels]);

  const handleViewRankCase = async (rankId: string, inspect: boolean) => {
    const rankToUse = rankId;
    const rankCase = userInfo?.data?.levelCases.find(
      (info) => info.case.name.toLowerCase() === rankToUse.toLowerCase(),
    );

    const caseId = rankCase?.case.id;

    if (!caseId) {
      return;
    }

    const rankCaseResponse = await fetchRankcaseForUser(caseId);
    const rankCaseData = rankCaseResponse.data;

    if (rankCaseResponse?.success && rankCaseData) {
      inspectRewardCaseModal.openModal(
        transformRankCaseForModal(rankCaseData, rankCase, rankToUse, inspect),
      );
    }
  };

  const handleInspectDailyCase = async (riskType: DailyCaseRiskType) => {
    try {
      const response = await fetchDailyCaseForUser(riskType);
      if (response?.success && response.data) {
        inspectRewardCaseModal.openModal(
          transformDailyCaseAPIForModal(response.data, riskType, true),
        );
      }
    } catch (error) {
      console.error("Failed to fetch daily case:", error);
    }
  };

  const handleClaimDailyCase = async (riskType: DailyCaseRiskType) => {
    try {
      // Fetch and open the case for spinning
      const response = await fetchDailyCaseForUser(riskType);
      if (response?.success && response.data) {
        inspectRewardCaseModal.openModal(
          transformDailyCaseAPIForModal(response.data, riskType, false),
        );
      }
    } catch (error) {
      console.error("Failed to claim daily case:", error);
    }
  };

  if (!me) {
    return;
  }

  // Format timer from {hours, minutes} to ISO date string
  const formatDailyCaseTimer = (
    timer: { hours: number; minutes: number } | undefined,
  ): string => {
    if (!timer) return "";
    const now = new Date();
    const futureTime = new Date(
      now.getTime() + timer.hours * 3600000 + timer.minutes * 60000,
    );
    return futureTime.toISOString();
  };

  return (
    <div className="flex w-full flex-col items-center justify-center">
      <RewardsBanner
        currentLevelInfo={me.currentLevel}
        nextLevelInfo={me.nextLevel}
        currentXP={me?.xp ?? 0}
        targetXP={me?.nextLevel?.xp ?? 0}
        username={me?.username ?? ""}
        userAvatarUrl={me?.avatar ?? ""}
      />

      <div className="flex justify-between mb-3 w-full">
        <p className="text-xs text-light-4 font-semibold">Daily Cases</p>
        <p>
          <span className="text-xs text-light-3 font-semibold mr-2">
            Next claim value:
          </span>
          <CoinDisplayer
            amount={userInfo?.data?.dailyCase.amount || 0}
            size={"sm"}
          />
        </p>
      </div>

      <DailyCasesDisplay
        redeemable={userInfo?.data?.dailyCase.amount || 0}
        timer={formatDailyCaseTimer(userInfo?.data?.dailyCase.timer)}
        handleInspectCase={handleInspectDailyCase}
        handleClaimCase={handleClaimDailyCase}
      />

      <Rakeback rakeAmount={userInfo?.data?.rakeback || 0} />

      <div className={cn("flex w-full flex-col items-center justify-center")}>
        <Loader2
          className={cn(
            "absolute z-30 text-primary h-10 w-10 animate-spin hidden",
            isLoading && "pointer-events-none block",
          )}
        />
        <div
          className={cn(
            "flex w-full b flex-col items-center justify-center",
            isLoading && "pointer-events-none opacity-50 blur-[2px]",
          )}
        >
          <LevelCases
            handleInspectCase={(rankId: string) =>
              handleViewRankCase(rankId, true)
            }
            handleOpenCase={(rankId: string) =>
              handleViewRankCase(rankId, false)
            }
            userXP={me?.xp ?? 0}
            rankKeysData={getRankKeysMap()}
          />
        </div>
      </div>

      <CreatorProgramBanner />
    </div>
  );
};

export default Rewards;
