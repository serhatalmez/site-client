"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import CaseDisplay from "@/app/rewards/components/CaseDisplay";
import CreatorProgramFooter from "@/app/rewards/components/creator";
import InfoDivider from "@/app/rewards/components/infoDivider";
import ProgressBar from "@/app/rewards/components/progressbar";
import RakebackSection from "@/app/rewards/components/rakeCase";
import RankLevels from "@/app/rewards/components/rankLevels";
import Image from "next/image";
import { useAppContext } from "@/contexts/AppContext";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useRewardContext } from "@/contexts/RewardsContext/RewardsContext";

const Rewards = () => {
  const [rakebackOpened, setRakebackOpened] = useState(false);
  const { me } = useAppContext();
  const {
    fetchRakeCaseForUser,
    redeemRakeCaseForUser,
    redeemRankCaseForUser,
    fetchRankcaseForUser,
    fetchKeysForUser,
    fetchRankCaseId,
  } = useRewardContext();

  const { toggleModal } = useModalContext();
  const rankInitialized = useRef(false);

  const levels = [
    "gladiator",
    "archer",
    "centurion",
    "senator",
    "amethyst",
    "emperor",
  ];

  // State for current selected rank data
  const [currentRankCaseId, setCurrentRankCaseId] = useState<number | null>(
    null,
  );
  const [currentRankKeys, setCurrentRankKeys] = useState<number>(0);
  const [isLoadingRankData, setIsLoadingRankData] = useState(false);

  const [selectedRank, setSelectedRank] = useState<
    "gladiator" | "archer" | "centurion" | "senator" | "amethyst" | "emperor"
  >("gladiator");
  const [currentRank, setCurrentRank] = useState("gladiator");
  const [nextRank, setNextRank] = useState("archer");
  const [progressRank, setProgressRank] = useState(0);
  const [nextTierXp, setNextTierXp] = useState(0);
  const [checkReload, setCheckReload] = useState(true);
  const [rakeValue, setRakeValue] = useState(0);
  useEffect(() => {
    console.log("Keys changed:", currentRankKeys);
  }, [currentRankKeys]);
  // Fetch rank case data only when selected rank changes
  useEffect(() => {
    const fetchRankData = async () => {
      setIsLoadingRankData(true);
      try {
        const caseIdResponse = await fetchRankCaseId(selectedRank);
        console.log("Case ID Response:", caseIdResponse); // Debug log

        if (
          caseIdResponse?.success &&
          typeof caseIdResponse.data === "number"
        ) {
          setCurrentRankCaseId(caseIdResponse.data);

          try {
            const keyResponse = await fetchKeysForUser(caseIdResponse.data);
            console.log("Raw Key Response:", keyResponse); // Log the raw response

            // Check if keyResponse exists and has the expected structure
            if (keyResponse === undefined) {
              console.error("Key response is undefined");
              return;
            }

            // Log the exact structure of keyResponse
            console.log("Key Response Structure:", {
              hasSuccess: "success" in keyResponse,
              hasData: "data" in keyResponse,
              dataType: typeof keyResponse.data,
              fullResponse: keyResponse,
            });

            if (keyResponse && typeof keyResponse.data === "number") {
              console.log("Setting keys to:", keyResponse.data);
              setCurrentRankKeys(keyResponse.data);
            } else {
              console.error("Invalid key response structure:", keyResponse);
              setCurrentRankKeys(0); // Set to default if invalid
            }
          } catch (keyError) {
            console.error(`Error fetching keys:`, keyError);
            setCurrentRankKeys(0);
          }
        } else {
          console.error("Invalid case ID response format:", caseIdResponse);
        }
      } catch (error) {
        console.error(`Error in fetchRankData:`, error);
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
        me.currentLevel.Tier.toLowerCase() as
          | "gladiator"
          | "archer"
          | "centurion"
          | "senator"
          | "amethyst"
          | "emperor",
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

  const handleViewRakeCase = async () => {
    const response = await fetchRakeCaseForUser();
    toggleModal(EModalType.OPEN_REWARD_CASE, "open", { response });
  };

  const handleViewRankCase = async () => {
    if (!isLoadingRankData && currentRankCaseId) {
      const response = await fetchRankcaseForUser(currentRankCaseId);
      toggleModal(EModalType.OPEN_REWARD_CASE, "open", {
        response,
        rank: selectedRank,
        keys: currentRankKeys,
      });
    }
  };

  const handleRankSelect = (level: string) => {
    setSelectedRank(
      level as
        | "gladiator"
        | "archer"
        | "centurion"
        | "senator"
        | "amethyst"
        | "emperor",
    );
  };

  const isSelectedRankHigher = (selected: string, current: string) => {
    return (
      levels.indexOf(selected.toLowerCase()) >
      levels.indexOf(current.toLowerCase())
    );
  };

  if (isLoadingRankData) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="text-lg text-gray-400">Loading rewards...</div>
      </div>
    );
  }

  return (
    <div className="px-5 py-12 md:px-32 md:py-12">
      <div className="flex w-full rounded-xl border border-dashed border-[#F5BE39] p-3.5">
        <div className="relative w-full overflow-hidden rounded-lg border border-yellow-500/30 bg-gray-800">
          <div className="relative aspect-[1433/220] w-full">
            <Image
              src="https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/v2/rewards/rewards/vipbanner.webp"
              alt="VIP Banner"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
          </div>
        </div>
      </div>
      <div className="h-8" />
      <RakebackSection
        handleViewRakeCase={handleViewRakeCase}
        handleOpenRakeCase={handleViewRankCase}
        value={rakeValue}
      />
      <InfoDivider />

      <RankLevels
        selectedRank={selectedRank}
        onRankSelect={handleRankSelect}
        levels={levels}
      />
      <div className="h-8" />

      <CaseDisplay
        selectedRank={selectedRank}
        currentRank={currentRank}
        handleViewRankCase={handleViewRankCase}
        isSelectedRankHigher={isSelectedRankHigher}
        keys={currentRankKeys}
      />

      <div className="mt-5 rounded-lg p-3">
        <ProgressBar
          progress={progressRank}
          currentRank={currentRank}
          nextRank={nextRank}
        />
        <div className="mt-3 flex flex-col items-center justify-between text-xs uppercase md:flex-row">
          <span className="mb-2 font-black text-gray-400 md:mb-0">
            CURRENT RANK:{" "}
            <span className="text-white">{currentRank.toUpperCase()}</span>
          </span>
          <span>
            <span className="text-yellow-400">{nextTierXp} XP </span>
            <span className="text-white">MORE UNTIL </span>
            <span className="text-emerald-400">{nextRank.toUpperCase()} </span>
          </span>
        </div>
      </div>

      <CreatorProgramFooter />
    </div>
  );
};

export default Rewards;
