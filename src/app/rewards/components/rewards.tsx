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

import { levelData } from "@/features/app/constants/level";
import { useAppStore } from "@/features/app/store";
import type {
  LevelCase,
  PrizePoolInfo,
  TPrizePoolType,
} from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Cases from "@/icons/cases.svg";
import { cn } from "@/lib/utils";
import {
  transformRakeCaseForModal,
  transformRankCaseForModal,
} from "@/utils/rewards-data-transform";
import { settings } from "@/utils/settings";

import { fetchInfoUser, fetchRankcaseForUser } from "../api/rewards-api";
import CaseDisplay from "./case-display";
import CreatorProgramBanner from "./footer";
import Rakeback from "./rakeback";
import LevelCases from "./rank-cases";
import RewardsBanner from "./rewards-banner";
import { CoinDisplayer } from "@/components/coin-displayer";

const Rewards = () => {
  // const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  // const inspectRewardCaseModal = useModal(EModalType.INSPECT_REWARD_CASE);

  // const rankInitialized = useRef(false);

  // const levels = useMemo(() => {
  //   return [...new Set(levelData.map((level) => level.tier.toLowerCase()))];
  // }, []);

  // const [levelCases, setLevelCases] = useState<LevelCase[]>([]);
  // const [bonusCases, setBonusCases] = useState<Omit<LevelCase, "timer">[]>([]);

  // const [selectedRank, setSelectedRank] = useState<(typeof levels)[number]>(
  //   levels[0],
  // );

  // const { data: userInfo, isLoading } = useQuery({
  //   queryKey: ["userInfo"],
  //   queryFn: fetchInfoUser,
  //   refetchOnWindowFocus: true,
  // });

  // useEffect(() => {
  //   if (userInfo?.success && userInfo.data) {
  //     setLevelCases(userInfo.data.levelCases);
  //     setBonusCases(userInfo.data.bonusCases);

  //     if (
  //       userInfo.data.levelCases.length > 0 &&
  //       me &&
  //       !rankInitialized.current
  //     ) {
  //       setSelectedRank(
  //         me.currentLevel.tier.toLowerCase() as (typeof levels)[number],
  //       );
  //       rankInitialized.current = true;
  //     }
  //   }
  // }, [userInfo, me]);

  // useEffect(() => {
  //   const handleWindowBlur = () => {
  //     if (inspectRewardCaseModal.isOpen) {
  //       inspectRewardCaseModal.closeModal();
  //     }
  //   };

  //   window.addEventListener("blur", handleWindowBlur);

  //   return () => {
  //     window.removeEventListener("blur", handleWindowBlur);
  //   };
  // }, [inspectRewardCaseModal]);

  // const getRankKeysMap = useCallback(() => {
  //   if (levelCases?.length > 0) {
  //     const keysMap: Record<string, number> = {};

  //     levelCases.forEach((info) => {
  //       const rankName = info.case.name.toLowerCase();
  //       if (levels.includes(rankName as string)) {
  //         keysMap[rankName] = info.keysAmount || 0;
  //       }
  //     });

  //     return keysMap;
  //   }
  //   return {};
  // }, [levelCases, levels]);

  // const handleViewRakeCase = async (type: TPrizePoolType = "daily") => {
  //   const poolInfo = bonusCases.find((info) => info.poolType === type);
  //   if (!poolInfo || !poolInfo.rakeCase) return;
  //   inspectRewardCaseModal.openModal(
  //     transformRakeCaseForModal(poolInfo, type, true),
  //   );
  // };

  // const handleOpenRakeCase = async (type: TPrizePoolType = "daily") => {
  //   const poolInfo = bonusCases[type];
  //   if (!poolInfo || !poolInfo.rakeCase) return;

  //   inspectRewardCaseModal.openModal(
  //     transformRakeCaseForModal(poolInfo, type, false),
  //   );
  // };

  // const handleViewRankCase = async (rankId?: string) => {
  //   const rankToUse = rankId || selectedRank;

  //   const rankCase = levelCases.find(
  //     (info) => info.name.toLowerCase() === rankToUse.toLowerCase(),
  //   );
  //   const caseId = rankCase?.id;
  //   if (!caseId) {
  //     return;
  //   }

  //   const rankCaseResponse = await fetchRankcaseForUser(caseId);
  //   const rankCaseData = rankCaseResponse.data;

  //   if (rankCaseResponse?.success && rankCaseData) {
  //     inspectRewardCaseModal.openModal(
  //       transformRankCaseForModal(rankCaseData, rankCase, rankToUse, true),
  //     );
  //   }
  // };

  // const handleOpenRankCase = async (rankId?: string) => {
  //   const rankToUse = rankId || selectedRank;

  //   const rankCase = levelCases.find(
  //     (info) => info.name.toLowerCase() === rankToUse.toLowerCase(),
  //   );
  //   const caseId = rankCase?.id;
  //   if (!caseId) {
  //     return;
  //   }
  //   const rankCaseResponse = await fetchRankcaseForUser(caseId);
  //   const rankCaseData = rankCaseResponse.data;

  //   if (rankCaseResponse?.success && rankCaseData) {
  //     inspectRewardCaseModal.openModal(
  //       transformRankCaseForModal(rankCaseData, rankCase, rankToUse, false),
  //     );
  //   }
  // };

  // if (!me) {
  //   return;
  // }

  // return (
  //   <div className="flex w-full flex-col items-center justify-center">
  //     <div className="main-padding w-full">
  //       <RewardsBanner
  //         currentLevelInfo={me.currentLevel}
  //         nextLevelInfo={me.nextLevel}
  //         currentXP={me?.xp ?? 0}
  //         targetXP={me?.nextLevel?.XP ?? 0}
  //         username={me?.username ?? ""}
  //         userAvatarUrl={me?.avatar ?? ""}
  //       />

  //       <div className="flex justify-between">
  //         <p className="text-sm text-light-3 font-medium mb-4">Rakeback</p>
  //         <p>
  //           <span className="text-sm text-light-3 font-medium mr-3">
  //             Next claim value:
  //           </span>
  //           {/* <CoinDisplayer amount={rakeValue} /> */}
  //         </p>
  //       </div>

  //       <div className={cn("flex w-full flex-col items-center justify-center")}>
  //         <Loader2
  //           className={cn(
  //             "absolute z-30 text-primary h-10 w-10 animate-spin hidden",
  //             isLoading && "pointer-events-none block",
  //           )}
  //         />
  //         <div
  //           className={cn(
  //             "flex w-full b flex-col items-center justify-center",
  //             isLoading && "pointer-events-none opacity-50 blur-[2px]",
  //           )}
  //         >
  //           <CaseDisplay
  //             handleInspectRakeCase={handleViewRakeCase}
  //             handleOpenRakeCase={handleOpenRakeCase}
  //             bonusCases={bonusCases}
  //           />
  //         </div>
  //       </div>

  //       <Rakeback
  //         handleOpenCase={() => {}}
  //         userXP={10}
  //         handleInspectCase={() => {}}
  //       />

  //       <div className={cn("flex w-full flex-col items-center justify-center")}>
  //         <Loader2
  //           className={cn(
  //             "absolute z-30 text-primary h-10 w-10 animate-spin hidden",
  //             isLoading && "pointer-events-none block",
  //           )}
  //         />
  //         <div
  //           className={cn(
  //             "flex w-full b flex-col items-center justify-center",
  //             isLoading && "pointer-events-none opacity-50 blur-[2px]",
  //           )}
  //         >
  //           <LevelCases
  //             handleInspectCase={(rankId: string) => handleViewRankCase(rankId)}
  //             handleOpenCase={(rankId: string) => handleOpenRankCase(rankId)}
  //             userXP={me?.xp ?? 0}
  //             rankKeysData={getRankKeysMap()}
  //           />
  //         </div>
  //       </div>
  //       <CreatorProgramBanner />
  //     </div>
  //   </div>
  // );

  return <div></div>;
};

export default Rewards;
