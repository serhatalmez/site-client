"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { UpgraderGameProgressSpinner } from "@/app/upgrader/components/Game/Spinner";
import { Button } from "@/components/Button";
import { IRollType } from "@/features/upgrader/types";
import { useUpgraderContext } from "@/contexts/UpgraderContext/UpgraderContext";
import { EUpgraderStates } from "@/contexts/UpgraderContext/types";

import "@/app/upgrader/components/Game/Progress/Progress.scss";

const UpgraderGameProgress = () => {
  const { round, setRound } = useUpgraderContext();

  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    const percent = 1 - round.chance;

    setPercentage(round.chance === 0 ? 0 : percent * 2160);
  }, [round]);

  return (
    <div className="scoped-class-games-upgrader-game-progress">
      {/* SVGs and visual elements */}
      <svg
        className="hexagonal-progress hexagonal-outer noselect"
        viewBox="2.23 -730 623.54 735"
      >
        <path
          className="track"
          d="M314 -723L625.77 -543L625.77 -183L314 -3L2.23 -183L2.23 -543L314 -723z"
        ></path>
      </svg>

      <svg
        id="innerHexagon"
        className="hexagonal-progress hexagonal-inner noselect"
        viewBox="2.23 -730 623.54 735"
      >
        <path
          className="track"
          d="M314 -723L625.77 -543L625.77 -183L314 -3L2.23 -183L2.23 -543L314 -723z"
        ></path>
      </svg>

      <svg
        className={`hexagonal-progress primary-stroke noselect ${
          round.rollType === "OVER" ? "mirror" : ""
        }`}
        data-progress="75"
        x="0px"
        y="0px"
        viewBox="2.23 -730 623.54 735"
      >
        <linearGradient
          id="gradient"
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
          gradientTransform="rotate(270)"
        >
          <stop offset="0%" stopColor="#FFE5B9" />
          <stop offset="100%" stopColor="#E1A94C" />
        </linearGradient>
        <path
          className="track"
          d="M314 -723L625.77 -543L625.77 -183L314 -3L2.23 -183L2.23 -543L314 -723z"
        ></path>
        <path
          className="fill"
          stroke="url(#gradient)"
          style={{ strokeDashoffset: percentage }}
          d="M314 -723L625.77 -543L625.77 -183L314 -3L2.23 -183L2.23 -543L314 -723z"
        ></path>
      </svg>

      {[...Array(2)].map((_, i) => (
        <svg
          key={`inner-${i}`}
          className={`hexagonal-progress hexagonal-inner inner-secondary noselect inner-${
            i + 1
          }`}
          x="0px"
          y="0px"
          viewBox="2.23 -730 623.54 735"
        >
          <linearGradient
            id="gradient2"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
            gradientTransform="rotate(360)"
          >
            <stop offset="0.26%" stopColor="rgba(225, 169, 76, 0)" />
            <stop offset="50%" stopColor="rgba(255, 229, 185, 0.32)" />
            <stop offset="100%" stopColor="rgba(225, 169, 76, 0)" />
          </linearGradient>
          <path
            className="fill"
            stroke="url(#gradient2)"
            style={{ strokeDashoffset: 0 }}
            d="M314 -723L625.77 -543L625.77 -183L314 -3L2.23 -183L2.23 -543L314 -723z"
          ></path>
        </svg>
      ))}

      <UpgraderGameProgressSpinner />

      <div className="play-area">
        <span className="chance-label win-chance">WIN CHANCE</span>

        <div className="chance">
          <span>{(round.chance * 100).toFixed(2)}%</span>
        </div>
        <div className="roll-types">
          {["UNDER", "OVER"].map((entry) => (
            <Button
              type="bet-option"
              size="small"
              key={`roll-type-${entry}`}
              onClick={() =>
                round.state === EUpgraderStates.PREPARATION &&
                setRound((prev) => ({ ...prev, rollType: entry as IRollType }))
              }
              className={`general-button button-dark-blue no-gradient-border ${
                entry === round.rollType ? "active" : ""
              }`}
            >
              <span>ROLL {entry}</span>
            </Button>
          ))}
        </div>

        <Button
          type="bet-option"
          size="small"
          onClick={() => {
            if (round.state === EUpgraderStates.PREPARATION) {
              setRound((prev) => ({
                ...prev,
                fastAnimation: !prev.fastAnimation,
              }));
            }
          }}
          className={`fast-anim-button general-button button-dark-blue no-gradient-border ${
            round.fastAnimation ? "active" : ""
          }`}
        >
          <span>FAST ANIMATION</span>
        </Button>
      </div>
    </div>
  );
};

export { UpgraderGameProgress };
