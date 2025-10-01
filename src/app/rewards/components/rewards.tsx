"use client";

import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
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
import Cases from "@/icons/cases.svg";
import { cn } from "@/lib/utils";

import { fetchInfoUser, fetchRankcaseForUser } from "../api/rewards-api";
import CaseDisplay from "./case-display";
import CreatorProgramBanner from "./footer";
import RankCases from "./rank-cases";
import RewardsBanner from "./rewards-banner";

const Rewards = () => {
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

  const { data: userInfo, isLoading } = useQuery({
    queryKey: ["userInfo"],
    queryFn: fetchInfoUser,
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    if (userInfo?.success && userInfo.data) {
      setRankCases(userInfo.data.rankCases);
      setRakeCases(userInfo.data.rakeCases);

      if (userInfo.data.rakeCases.daily?.rakeCase?.price) {
        setRakeValue(userInfo.data.rakeCases.daily.rakeCase.price);
      }

      if (
        userInfo.data.rankCases.length > 0 &&
        me &&
        !rankInitialized.current
      ) {
        setSelectedRank(
          me.currentLevel.Tier.toLowerCase() as (typeof levels)[number],
        );
        rankInitialized.current = true;
      }
    }
  }, [userInfo, me]);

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

    const RankCaseResponse = await fetchRankcaseForUser(caseId);

    inspectRewardCaseModal.openModal({
      response: RankCaseResponse,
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

    const RankCaseResponse = await fetchRankcaseForUser(caseId);

    inspectRewardCaseModal.openModal({
      response: RankCaseResponse,
      rank: rankToUse,
      keys: rankCase.keysAmount || 0,
      initialTimer: rankCase.timer,
      inspecting: false,
    });
  };

  if (!me) {
    return;
  }

  return (
    <div className="flex w-full flex-col items-center justify-center">
      <div
        className={cn(
          `fixed top-0 z-[-1] h-full w-full overflow-hidden [background-image:radial-gradient(50%_100%_at_50%_0%,_#202430_0%,_#111218_75%)]`,
        )}
      />

      <div className="main-padding w-full bg-transparent ">
        <RewardsBanner
          currentLevelInfo={me.currentLevel}
          nextLevelInfo={me.nextLevel}
          currentXP={me?.xp ?? 0}
          targetXP={me?.nextLevel?.XP ?? 0}
          username={me?.username ?? ""}
          userAvatarUrl={me?.avatar ?? ""}
        />

        <div className="mb-4 hidden w-full justify-start md:flex">
          <div className="flex items-center gap-2 py-2 text-lg font-bold text-light-2">
            <span className="text-light-2">
              <Cases />
            </span>
            Rakeback
          </div>
        </div>

        <div className={cn("flex w-full flex-col items-center justify-center")}>
          <Loader2
            className={cn(
              "absolute z-30 text-yellow-2 h-10 w-10 animate-spin hidden",
              isLoading && "pointer-events-none block",
            )}
          />
          <div
            className={cn(
              "flex w-full b flex-col items-center justify-center",
              isLoading && "pointer-events-none opacity-50 blur-[2px]",
            )}
          >
            <CaseDisplay
              handleInspectRakeCase={handleViewRakeCase}
              handleOpenRakeCase={handleOpenRakeCase}
              rakeCases={rakeCases}
            />
          </div>
        </div>

        <div className={cn("flex w-full flex-col items-center justify-center")}>
          <Loader2
            className={cn(
              "absolute z-30 text-yellow-2 h-10 w-10 animate-spin hidden",
              isLoading && "pointer-events-none block",
            )}
          />
          <div
            className={cn(
              "flex w-full b flex-col items-center justify-center",
              isLoading && "pointer-events-none opacity-50 blur-[2px]",
            )}
          >
            <RankCases
              handleInspectCase={(rankId: string) => handleViewRankCase(rankId)}
              handleOpenCase={(rankId: string) => handleOpenRankCase(rankId)}
              userXP={me?.xp ?? 0}
              rankKeysData={getRankKeysMap()}
            />
          </div>
        </div>
        <CreatorProgramBanner />
      </div>
    </div>
  );
};

export default Rewards;
