"use client";

import Image from "next/image";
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
import { useAppContext } from "@/contexts/AppContext";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useRewardContext } from "@/contexts/RewardsContext/RewardsContext";

const Rewards = () => {
  const [rakebackOpened, setRakebackOpened] = useState(false);
  const { me } = useAppContext();
  const {
    fetchRakeCaseForUser,
    fetchRankcaseForUser,
    fetchKeysForUser,
    fetchRankCaseId,
    fetchAllTimeWins,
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
  const [allTimeWins, setAllTimeWins] = useState<number>(0);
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
      fetchAllTimeWins().then((response) => {
        setAllTimeWins(response.data);
      });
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
    toggleModal(EModalType.OPEN_REWARD_CASE, "open", {
      response,
    });
  };
  const handleInspectRakeCase = async () => {
    const response = await fetchRakeCaseForUser();
    toggleModal(EModalType.INSPECT_REWARD_CASE, "open", {
      response,
    });
  };

  const handleViewRankCase = async () => {
    if (!isLoadingRankData && currentRankCaseId) {
      try {
        const response = await fetchRankcaseForUser(currentRankCaseId);
        // Now we can pass this response directly to the modal
        toggleModal(EModalType.OPEN_REWARD_CASE, "open", {
          response,
          rank: selectedRank,
          keys: currentRankKeys,
        });
      } catch (error) {
        console.error("Error fetching rank case:", error);
        // Handle error appropriately
      }
    }
  };

  const handleInspectRankCase = async () => {
    if (!isLoadingRankData && currentRankCaseId) {
      try {
        const response = await fetchRankcaseForUser(currentRankCaseId);
        // Now we can pass this response directly to the modal
        toggleModal(EModalType.INSPECT_REWARD_CASE, "open", {
          response,
          rank: selectedRank,
          keys: currentRankKeys,
        });
      } catch (error) {
        console.error("Error fetching rank case:", error);
      }
    }
  };

  const handleRankSelect = useCallback((level: string) => {
    setSelectedRank(
      level as
        | "gladiator"
        | "archer"
        | "centurion"
        | "senator"
        | "amethyst"
        | "emperor",
    );
  }, []);

  const isSelectedRankHigher = useCallback(
    (selected: string, current: string) => {
      return (
        levels.indexOf(selected.toLowerCase()) >
        levels.indexOf(current.toLowerCase())
      );
    },
    [levels],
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
      <div className="main-padding w-full px-4 py-12 md:px-0 md:py-12">
        <div className="flex w-full rounded-xl border border-dashed border-gold-main p-3.5">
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
      </div>
      <div className="h-8" />
      <RakebackSection
        handleViewRakeCase={handleInspectRakeCase}
        handleOpenRakeCase={handleViewRakeCase}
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
        handleInspectRankCase={handleInspectRankCase}
        isSelectedRankHigher={isSelectedRankHigher}
        keys={currentRankKeys}
        allTimeWins={allTimeWins}
      />

      <div className="mt-5 rounded-lg p-3">
        <ProgressBar
          progress={progressRank}
          currentRank={currentRank}
          nextRank={nextRank}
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
          allTimeWins={allTimeWins}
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
              <span className="text-gold-main">{nextTierXp} XP </span>
              <span className="text-white">MORE UNTIL </span>
              <span className="text-emerald-400">
                {nextRank.toUpperCase()}{" "}
              </span>
            </span>
          </div>
        </div>

        <CreatorProgramFooter />
      </div>
    </div>
  );
};

export default Rewards;
