import React from "react";

import { useAffiliatesContext } from "@/contexts/AffiliatesContext";

import "@/app/affiliates/components/LevelData/LevelData.scss";

function LevelData() {
  const { affiliate } = useAffiliatesContext();

  if (!affiliate) return null;

  const trackProgress = "10%";

  return (
    <div className="scoped-class-pages-affiliates-leveldata">
      <div className="tiers">
        {Array.from({ length: 6 }, (_, i) => i + 1).map((i) => (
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
    </div>
  );
}

export { LevelData };
