import React from "react";
import Image from "next/image";

import { Button } from "@/components/Button";
import { useUpgraderContext } from "@/contexts/UpgraderContext/UpgraderContext";
import { EUpgraderStates } from "@/contexts/UpgraderContext/types";

import "@/app/upgrader/components/Game/Output/Output.scss";
import { BetAnimatedNumber } from "@/components/BetAnimatedNumber";
import { getFullNameFormattedWithLowerCaseAndDash } from "@/utils/getFullNameFormattedWithLowerCaseAndDash";

const UpgraderGameOutput = () => {
  const { round, setRound } = useUpgraderContext();

  const showItem =
    round.skins.length > 0
      ? round.skins.sort((a, b) => b.price - a.price)[0]
      : null;

  const selectedItemsCount = round.skins.length;

  return (
    <div
      className={`scoped-class-games-upgrader-game-output mirror ${
        round.state !== EUpgraderStates.PREPARATION ? "disable-clicks" : ""
      }`}
    >
      <div className="line">
        <div className="wrap">
          {round.result && <div className="active-line"></div>}
        </div>
      </div>
      <div className="output-wrapper">
        <div className="output-item gradient-border">
          {round.result && (
            <>
              <div className="bg-active"></div>
              <div className="bg-active-2"></div>
              <div className="bg-active-3"></div>
            </>
          )}
          <div className="bg"></div>
          {showItem && (
            <>
              <div className="item-image">
                <Image
                  src={`https://test.jf.je/img/${getFullNameFormattedWithLowerCaseAndDash(
                    showItem.name
                  )}.png`}
                  alt="Selected Item"
                  width={96}
                  height={96}
                />
              </div>
              <div className="amount">
                <Image
                  src="/assets/img/games/upgrader/input-chips.png"
                  alt="Coin"
                  width={20}
                  height={20}
                />
                <span className="total-amount gradient-primary">
                  {round.targetPrice.toFixed(2)}
                </span>
              </div>
              {selectedItemsCount > 1 && (
                <div className="more-items">
                  +{selectedItemsCount - 1} more items
                </div>
              )}
            </>
          )}
        </div>

        <Button
          className="button-clear"
          onClick={() => {
            setRound((prev) => ({
              ...prev,
              skins: [],
            }));
          }}
        >
          <span>CLEAR SELECTION</span>
        </Button>
      </div>
    </div>
  );
};

export { UpgraderGameOutput };
