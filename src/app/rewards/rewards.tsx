/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import React, { useEffect, useState } from "react";

import "@/app/rewards/page.scss";
import Image from "next/image";
import { Button } from "@/components/Button";
import { useTimer } from "@/hooks/useTimer";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import { useAppContext } from "@/contexts/AppContext";
import { useRewardContext } from "@/contexts/RewardsContext/RewardsContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useModalContext } from "@/contexts/ModalContext";

function Rewards() {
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

  const rankCaseTimer = useTimer(89400);
  const { toggleModal } = useModalContext();

  useEffect(() => {
    handlefetchRakeCaseForUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  // Use useEffect to update selectedRank if currentRank changes
  useEffect(() => {
    if (me) {
      setSelectedRank(me.currentLevel.Tier.toLowerCase());
      setCurrentRank(me.currentLevel.Tier.toLowerCase());
      setNextRank(me.nextTier.Tier.toLowerCase());
      setProgressRank(parseFloat(((me.xp / me.nextTier.XP) * 100).toFixed(2)));

      setNextTierXp(me.nextTier.XP - me.xp);
    }
  }, [me]);

  const handlefetchRakeCaseForUser = async () => {
    const response = await fetchRakeCaseForUser();
    if (response.success) {
      console.log(response, "response");
      const { time } = response.data;
      setRakebackOpened(true);
      setRakeBackTimerMS(time); // Set the timer from the API response
    }
  };

  const handleRedeemRakeCase = async () => {
    await redeemRakeCaseForUser().then((res) => {
      console.log(res);
    });
    setRakebackOpened(false);
  };

  const handleRankSelect = (rank: string) => {
    setSelectedRank(rank);
  };

  const handleViewRakeCase = async () => {
    const response = await fetchRakeCaseForUser();
    toggleModal(EModalType.OPEN_REWARD_CASE, "open", { response });
  };

  const handlefetchRankCaseForUser = async (caseidstr: string) => {
    const caseid = Number(rankToNumber(caseidstr));
    const response = await fetchRankcaseForUser(caseid);
    console.log(response);
    if (response.success) {
      const { timer, caseInfo } = response.data;
      setRankCaseOpened(true);
    }
  };

  const handleRedeemRankCase = async (caseidstr: string) => {
    // const caseid = Number(rankToNumber(caseidstr));
    // await redeemRankCaseForUser(caseid);
    // setRankCaseOpened(false);
  };

  const isSelectedRankHigher = (selected: string, current: string) => {
    return (
      levels.indexOf(selected.toLowerCase()) >
      levels.indexOf(current.toLowerCase())
    );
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
          src={`/assets/img/ranks/${currentRank.toLowerCase()}.webp`}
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
          src={`/assets/img/ranks/${nextRank.toLowerCase()}.webp`}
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
        return 1;
      case "archer":
        return 2;
      case "centurion":
        return 3;
      case "senator":
        return 4;
      case "amethyst":
        return 5;
      case "emperor":
        return 6;
      default:
        return 1;
    }
  };

  useEffect(() => {
    console.log("Rewards page mounted");
    console.log();
  }, []);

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
            This case is openable for free every 24 hours. Make sure to visit
            everyday so you don't miss it.
          </p>

          <div className="buttons">
            {/* {rakebackOpened && timeLeftRake > 0 ? ( */}
            <div className="timer primary-button">{`${timeLeftRake}`}</div>
            {/* ) : ( */}
            <Button
              type="primary"
              className="primary-button"
              onClick={() => {
                //toggleModal(EModalType.OPEN_REWARD_CASE, "open");
                handleRedeemRakeCase();
              }}
            >
              OPEN CASE
            </Button>
            {/* )} */}

            <Button type="secondary" onClick={handleViewRakeCase}>
              VIEW CONTENTS{" "}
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
              src={`/assets/img/ranks/${level}.webp`}
              alt={level}
              width={80}
              height={55}
            />
            <span className="level-text">{level.toUpperCase()}</span>
          </div>
        ))}
      </div>

      <div className="reward">
        <Image
          src={`/assets/img/cases/${selectedRank.toLowerCase()}.webp`}
          alt={`${selectedRank} Case`}
          width={300}
          height={200}
        />

        <div className="content">
          <h3 className="title">{selectedRank.toUpperCase()} CASE</h3>
          <p className="description">
            This case is openable for free every 24 hours. Make sure to visit
            everyday so you don't miss it.
          </p>

          <div className="buttons">
            {rankCaseOpened ? (
              <div className="timer primary-button">{`${rankCaseTimer.day}:${rankCaseTimer.hour}:${rankCaseTimer.minute}:${rankCaseTimer.second}`}</div>
            ) : (
              <Button
                type={
                  isSelectedRankHigher(selectedRank, currentRank)
                    ? "secondary"
                    : "primary"
                }
                className="primary-button"
                onClick={() => handleRedeemRankCase(selectedRank)}
              >
                OPEN RANK CASE
              </Button>
            )}

            <Button
              type="secondary"
              onClick={() => handlefetchRankCaseForUser(selectedRank)}
            >
              VIEW CONTENTS
            </Button>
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
}

export default Rewards;
