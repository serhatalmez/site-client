/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import React, { useState } from "react";

import "@/app/rewards/page.scss";
import Image from "next/image";
import { Button } from "@/components/Button";
import { useTimer } from "@/hooks/useTimer";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";

function Rewards() {
  const [rakebackOpened, setRakebackOpened] = useState(false);
  const [rankCaseOpened, setRankCaseOpened] = useState(false);

  const rakebackTimer = useTimer(89400);
  const rankCaseTimer = useTimer(89400);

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
          src="/assets/img/rewards/rakeback-case.png"
          alt="Rakeback Case"
          width={300}
          height={200}
        />

        <div className="content">
          <h3 className="title">DAILY RAKEBACK CASE</h3>
          <p className="description">
            This case is openable for free every 24 hours. Make sure to visit
            everyday so you don’t miss it.
          </p>

          <div className="buttons">
            {rakebackOpened ? (
              <div className="timer primary-button">{`${rakebackTimer.day}:${rakebackTimer.hour}:${rakebackTimer.minute}:${rakebackTimer.second}`}</div>
            ) : (
              <Button type="primary" className="primary-button">
                OPEN CASE
              </Button>
            )}

            <Button type="secondary">VIEW CONTENTS</Button>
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
        <div className="level active">
          <Image
            src="/assets/img/levels/gladiator.png"
            alt="Archer"
            width={80}
            height={65}
          />
          <span className="level-text">GLADIATOR</span>
        </div>
        <div className="level">
          <Image
            src="/assets/img/levels/archer.png"
            alt="Archer"
            width={90}
            height={65}
          />
          <span className="level-text">ARCHER</span>
        </div>
        <div className="level">
          <Image
            src="/assets/img/levels/centurion.png"
            alt="Centurion"
            width={90}
            height={65}
          />
          <span className="level-text">CENTURION</span>
        </div>
        <div className="level">
          <Image
            src="/assets/img/levels/senator.png"
            alt="Senator"
            width={90}
            height={65}
          />
          <span className="level-text">SENATOR</span>
        </div>
        <div className="level">
          <Image
            src="/assets/img/levels/amethyst.png"
            alt="Amethyst"
            width={90}
            height={65}
          />
          <span className="level-text">AMETHYST</span>
        </div>
        <div className="level">
          <Image
            src="/assets/img/levels/emperor.png"
            alt="Emperor"
            width={90}
            height={65}
          />
          <span className="level-text">EMPEROR</span>
        </div>
      </div>

      <div className="reward">
        <Image
          src="/assets/img/rewards/rakeback-case.png"
          alt="Rakeback Case"
          width={300}
          height={200}
        />

        <div className="content">
          <h3 className="title">DAILY RAKEBACK CASE</h3>
          <p className="description">
            This case is openable for free every 24 hours. Make sure to visit
            everyday so you don’t miss it.
          </p>

          <div className="buttons">
            {rankCaseOpened ? (
              <div className="timer primary-button">{`${rankCaseTimer.day}:${rankCaseTimer.hour}:${rankCaseTimer.minute}:${rankCaseTimer.second}`}</div>
            ) : (
              <Button type="primary" className="primary-button">
                OPEN RANK CASE
              </Button>
            )}

            <Button type="secondary">VIEW CONTENTS</Button>
          </div>
        </div>
      </div>

      <div className="creator-program-footer">
        <h3 className="title">CREATOR PROGRAM</h3>
        <p className="description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud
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
