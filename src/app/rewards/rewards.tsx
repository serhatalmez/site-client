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
import { useAppContext } from "@/contexts/AppContext";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useRewardContext } from "@/contexts/RewardsContext/RewardsContext";

const Rewards = () => {
  const [rakebackOpened, setRakebackOpened] = useState(false);
  const [rankCaseOpened, setRankCaseOpened] = useState(false);
  const { me } = useAppContext();
  const {
    fetchRakeCaseForUser,
    redeemRakeCaseForUser,
    redeemRankCaseForUser,
    fetchRankcaseForUser,
  } = useRewardContext();

  const [rakebackTimerMS, setRakeBackTimerMS] = useState(0);
  const TWENTY_FOUR_HOURS_IN_SECONDS = 24 * 60 * 60;
  const elapsedSeconds = Math.floor(rakebackTimerMS / 1000);
  const remainingSeconds = Math.max(
    0,
    TWENTY_FOUR_HOURS_IN_SECONDS - elapsedSeconds,
  );
  const timeLeftRake = remainingSeconds;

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

  const [selectedRank, setSelectedRank] = useState<
    "gladiator" | "archer" | "centurion" | "senator" | "amethyst" | "emperor"
  >("gladiator");
  const [currentRank, setCurrentRank] = useState("gladiator");
  const [nextRank, setNextRank] = useState("archer");
  const [progressRank, setProgressRank] = useState(0);
  const [nextTierXp, setNextTierXp] = useState(0);
  const [checkReload, setCheckReload] = useState(true);
  const [rakeValue, setRakeValue] = useState(0);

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
    const response = await fetchRankcaseForUser(rankToNumber(selectedRank));
    toggleModal(EModalType.OPEN_REWARD_CASE, "open", {
      response,
      rank: selectedRank,
    });
  };

  const rankToNumber = (rank: keyof typeof rankMap) => {
    const rankMap = {
      gladiator: 60,
      archer: 61,
      centurion: 62,
      senator: 63,
      amethyst: 64,
      emperor: 65,
    };
    return rankMap[rank] || 0;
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

  return (
    <div className="px-5 py-12 md:px-32 md:py-12">
      <div className="flex w-full rounded-xl border border-dashed border-[#F5BE39] p-3.5">
        <div className="relative flex h-40 w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-yellow-500/30 bg-gray-800 md:h-48">
          <div className="absolute inset-0 bg-[url('https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/v2/rewards/rewards/vipbanner.webp')] bg-cover bg-center bg-no-repeat" />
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
