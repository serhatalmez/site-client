/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import React, { useEffect, useState, useRef, useMemo } from "react";

import "@/app/rewards/page.scss";
import Image from "next/image";
import { Button } from "@/components/Button";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import { useAppContext } from "@/contexts/AppContext";
import { useRewardContext } from "@/contexts/RewardsContext/RewardsContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useModalContext } from "@/contexts/ModalContext";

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

  const [rakebackTimerMS, setRakeBackTimerMS] = useState<number>(0);
  const TWENTY_FOUR_HOURS_IN_SECONDS = 24 * 60 * 60;
  const elapsedSeconds = Math.floor(rakebackTimerMS / 1000);
  const remainingSeconds = Math.max(
    0,
    TWENTY_FOUR_HOURS_IN_SECONDS - elapsedSeconds
  );
  const timeLeftRake = remainingSeconds;

  // const rankCaseTimer = useTimer(89400);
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

  const [selectedRank, setSelectedRank] = useState("gladiator");
  const [currentRank, setCurrentRank] = useState("gladiator");
  const [nextRank, setNextRank] = useState("archer");
  const [progressRank, setProgressRank] = useState(0);
  const [nextTierXp, setNextTierXp] = useState(0);
  const [checkReload, setCheckReload] = useState(true);

  // Initial setup of rank data
  useMemo(() => {
    if (me && !rankInitialized.current && checkReload) {
      setSelectedRank(me.currentLevel.Tier.toLowerCase());
      setCurrentRank(me.currentLevel.Tier.toLowerCase());
      setNextRank(me.nextTier.Tier.toLowerCase());
      setProgressRank(parseFloat(((me.xp / me.nextTier.XP) * 100).toFixed(2)));
      setNextTierXp(me.nextTier.XP - me.xp);
      rankInitialized.current = true;
      setCheckReload(false);
    }
  }, [me]);

  useEffect(() => {
    handlefetchRakeCaseForUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlefetchRakeCaseForUser = async () => {
    const response = await fetchRakeCaseForUser();
    if (response.success) {
      console.log(response, "response");
      const { time } = response.data;
      setRakebackOpened(true);
      setRakeBackTimerMS(time);
    }
  };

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

  const ProgressBar = ({
    progress,
    currentRank,
    nextRank,
  }: {
    progress: number;
    currentRank: string;
    nextRank: string;
  }) => (
    <div className="progress-container">
      <div className="rank-icon">
        <Image
          src={`https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/${currentRank.toLocaleLowerCase()}.png`}
          alt={currentRank}
          width={42}
          height={42}
        />
      </div>
      <div className="progress-bar">
        <div className="progress" style={{ width: `${progress}%` }} />
        <div
          className="progress-indicator"
          style={{ left: `calc(${progress}% - 1px)` }}
        />
      </div>
      <div className="rank-icon">
        <Image
          src={`https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/${nextRank.toLocaleLowerCase()}.png`}
          alt={nextRank}
          width={42}
          height={42}
        />
      </div>
    </div>
  );

  const rankToNumber = (rank: string) => {
    switch (rank) {
      case "gladiator":
        return 126;
      case "archer":
        return 127;
      case "centurion":
        return 128;
      case "senator":
        return 129;
      case "amethyst":
        return 130;
      case "emperor":
        return 131;
      default:
        return 0;
    }
  };

  const handleRankSelect = (rank: string) => {
    setSelectedRank(rank);
  };
  const isSelectedRankHigher = (selected: string, current: string) => {
    return (
      levels.indexOf(selected.toLowerCase()) >
      levels.indexOf(current.toLowerCase())
    );
  };
  useEffect(() => {
    console.log("DEBUGGING REFERSH");
    console.log(rakebackOpened);
    console.log(rankCaseOpened);
    // console.log(rankCaseTimer);
    console.log(selectedRank);
    console.log(currentRank);
    console.log(nextRank);
    console.log(progressRank);
  }, [
    rakebackOpened,
    rankCaseOpened,
    // rankCaseTimer,
    selectedRank,
    currentRank,
    nextRank,
    progressRank,
    nextTierXp,
  ]);

  return (
    <div className="scoped-class-pages-rewards">
      <div className="header">
        <div className="gradient-bg" />
        <Image
          src="/assets/img/rewards/header-icon.svg"
          alt="Rewards"
          width={42}
          height={42}
        />
        <span className="subtitle">EXPLORE OUR</span>
        <span className="title">EXCLUSIVE VIP REWARDS</span>
      </div>

      <div className="rakeback">
        <Image
          src="https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/rakeback-case.png"
          alt="Rakeback Case"
          width={300}
          height={200}
        />

        <div className="content">
          <h3 className="title">DAILY RAKEBACK CASE</h3>
          <p className="description">
            This case is openable every 24 hours and is based on how much you
            have wagered. Make sure to play everyday so you don't miss it.
          </p>

          <div className="buttons">
            <Button type="primary" onClick={handleViewRakeCase}>
              OPEN CASE{" "}
            </Button>
          </div>
        </div>

        <Image
          src="/assets/img/rewards/rakeback-char.png"
          alt="Rakeback Char"
          className="rakeback-char"
          width={420}
          height={240}
        />
      </div>

      <div className="info-divider">
        <div className="gradient-bg" />
        <p>
          Climb up our <span className="gold">CSGOLD VIP Ranks</span> & increase
          your <span className="gold">VIP Benefits</span>
        </p>
      </div>

      <div className="levels">
        {levels.map((level) => (
          <div
            key={level}
            className={`level ${
              level === selectedRank.toLowerCase() ? "active" : ""
            }`}
            onClick={() => handleRankSelect(level)}
          >
            <Image
              src={`https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/${level}.png`}
              alt={level}
              width={52}
              height={46}
            />
            <span className="level-text">{level.toUpperCase()}</span>
          </div>
        ))}
      </div>

      <div className="reward">
        <Image
          src={`https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/${selectedRank}-case.png`}
          alt={`${selectedRank} Case`}
          width={300}
          height={200}
        />

        <div className="content">
          <h3 className="title">{selectedRank.toUpperCase()} CASE</h3>
          <p className="description">
            Obtain keys by leveling up and unlock this case. The keys can be
            used every hour.
          </p>

          <div className="buttons">
            <Button
              type={
                /* isSelectedRankHigher(selectedRank, currentRank)
                  ? "secondary"
                  :  */ "primary"
              }
              // disabled={isSelectedRankHigher(selectedRank, currentRank) && true}
              onClick={handleViewRankCase}
              className="primary-button"
            >
              {isSelectedRankHigher(selectedRank, currentRank)
                ? "LOCKED"
                : "OPEN RANK CASE"}
            </Button>{" "}
          </div>
        </div>
      </div>

      <div className="rank-progress">
        <ProgressBar
          progress={progressRank}
          currentRank={currentRank}
          nextRank={nextRank}
        />
        <div className="rank-info">
          <span className="current-rank">
            CURRENT RANK:{" "}
            <span style={{ color: "white" }}>{currentRank.toUpperCase()}</span>
          </span>
          <span className="xp-needed">
            <span style={{ color: "#F6C358" }}>{nextTierXp} XP </span> MORE
            UNTIL{" "}
            <span style={{ color: "#3CF3B1" }}>{nextRank.toUpperCase()} </span>
          </span>
        </div>
      </div>

      <div className="creator-program-footer">
        <h3 className="title">CREATOR PROGRAM</h3>
        <p className="description">
          Want to get rewarded for sharing clips of your funny moments or
          amazing wins? Learn more by joining our creator discord
        </p>

        <Button type="white">JOIN NOW</Button>

        <div className="socials">
          <p>Supported socials:</p>

          <FaInstagram />
          <FaTiktok />
          <FaYoutube />
        </div>
      </div>
    </div>
  );
};

export default Rewards;
