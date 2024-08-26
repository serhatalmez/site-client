"use client";

import React from "react";
import { useUpgraderContext } from "@/contexts/UpgraderContext/UpgraderContext";
import { commafy } from "@/utils/commafy";
import Image from "next/image";

import "@/app/upgrader/components/Feed/Feed.scss";
import { getFullNameFormattedWithLowerCaseAndDash } from "@/utils/getFullNameFormattedWithLowerCaseAndDash";

const UpgraderFeed = () => {
  const { history } = useUpgraderContext();

  return (
    <div className="scoped-class-games-upgrader-feed">
      {history.map((entry, index) => (
        <div className={`feed mr-3`} key={`feed-${index}`}>
          <div className="top-area">
            <div className="box-input">
              <div className="material-container">
                <Image
                  width={30}
                  height={30}
                  src="/assets/img/app/chips.svg"
                  alt="chips"
                />
              </div>
              <span className={`amount gradient-primary`}>
                {commafy(entry.amount)}
              </span>
            </div>

            <div className="box-output">
              <div className="material-container">
                <Image
                  width={250}
                  height={250}
                  src={`https://test.jf.je/img/${getFullNameFormattedWithLowerCaseAndDash(
                    entry.targetItems[0]
                  )}.png`}
                  alt="output item"
                />
              </div>
              <span className={`amount gradient-primary`}>
                {commafy(entry.targetPrice)}
              </span>
            </div>
          </div>

          <div className="bottom-area">
            <div className="user-pp">
              <Image
                width={30}
                height={30}
                src={entry.avatar}
                alt="user avatar"
              />
            </div>
            <div className={`multiplier ${entry.result ? "color-green" : ""}`}>
              x{entry.targetOdds}
            </div>
          </div>

          <div className="hexagon-wrap">
            <div className="hexagon">
              <Image
                height={30}
                width={30}
                src={`/assets/img/games/upgrader/icon-${
                  entry.result ? "success" : "fail"
                }.svg`}
                alt={entry.result ? "success" : "fail"}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export { UpgraderFeed };
