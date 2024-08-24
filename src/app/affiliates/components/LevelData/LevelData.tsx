import React from "react";

import { useAffiliatesContext } from "@/contexts/AffiliatesContext";

import { commafy } from "@/utils/commafy";

import "@/app/affiliates/components/LevelData/LevelData.scss";

function LevelData() {
  const { affiliate } = useAffiliatesContext();

  if (!affiliate) return null;

  const trackProgress = "10%";

  const nextLevelRequirement = 2;

  return (
    <div className="scoped-class-pages-affiliates-leveldata">
      <div className="tiers">
        {Array.from({ length: 5 }, (_, i) => i + 1).map((i) => (
          <div className="tier-area" key={`tier-area-${i}`}>
            <span className={i <= affiliate.level ? "gradient-primary" : ""}>
              TIER {i}
            </span>
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="progressbar">
        <div className="track" style={{ width: trackProgress }}></div>
        <div className="progressbar-ticks">
          <div className="wrap">
            {Array.from({ length: 5 }, (_, i) => i + 1).map((i) => (
              <div className="tick" key={`tick-${i}`}>
                {i !== 1 && i !== 5 && (
                  <div
                    className={`tick-indicator ${
                      i <= affiliate.level ? "selected" : ""
                    }`}
                  ></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {nextLevelRequirement > 0 && (
        <p className="next-level-requirement">
          Your code needs an amount of{" "}
          <span className="color-primary">{commafy(nextLevelRequirement)}</span>{" "}
          wager for next tier
        </p>
      )}
    </div>
  );
}

export { LevelData };
