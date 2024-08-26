"use client";

import React, { useState, useEffect } from "react";
import { BetAnimatedNumber } from "@/components/BetAnimatedNumber"; // Assuming this component exists
import { BetInput } from "@/components/BetInput"; // Assuming this component exists
import { InputSlider } from "@/components/BetInputSlider"; // Assuming this component exists
import Image from "next/image";
import { useUpgraderContext } from "@/contexts/UpgraderContext/UpgraderContext";
import { EUpgraderStates } from "@/contexts/UpgraderContext/types";

import "@/app/upgrader/components/Game/Input/Input.scss";

const UpgraderGameInput = () => {
  const { betAmount, setBetAmount, round } = useUpgraderContext();

  const [rangeBetAmount, setRangeBetAmount] = useState(500);
  const [ticker, setTicker] = useState(0);
  const [rangeTicker, setRangeTicker] = useState(0);

  // useEffect(() => {
  //   setRangeBetAmount(betAmount);
  //   setTicker((prev) => prev + 1);
  //   setRangeTicker((prev) => prev + 1);
  // }, [betAmount]);

  // useEffect(() => {
  //   if (rangeBetAmount !== betAmount) {
  //     setBetAmount(rangeBetAmount);
  //     setTicker((prev) => prev + 1);
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [rangeBetAmount]);

  // useEffect(() => {
  //   let newAmount = betAmount;
  //   let updateTicker = false;

  //   if (newAmount > round.targetPrice) {
  //     newAmount = round.targetPrice;
  //     updateTicker = true;
  //   }

  //   setRangeBetAmount(newAmount);

  //   if (updateTicker) {
  //     setTicker((prev) => prev + 1);
  //   }
  // }, [betAmount]);

  return (
    <div
      className={`scoped-class-games-upgrader-game-input ${
        !(round.state === EUpgraderStates.PREPARATION) ? "disable-clicks" : ""
      }`}
    >
      <div className="line"></div>
      <div className="input-wrapper">
        <div className="input-item gradient-border gradient-border-gold">
          <div className="item-image">
            <Image
              width={96}
              height={96}
              src="/assets/img/games/upgrader/input-chips.png"
              alt="input chips"
            />
          </div>
          <div className="amount">
            <span className="total-amount gradient-primary">
              <BetAnimatedNumber value={betAmount} />
            </span>
          </div>
        </div>
        <div className="bet-area">
          <BetInput
            type="betinput"
            betAmount={betAmount}
            onBetAmountChange={setBetAmount}
            disableExtraButtons={true}
            upgraderButtons={true}
          />

          {/* <div className="slider">
            <InputSlider
              value={rangeBetAmount}
              min={50}
              max={round.targetPrice}
              trackBgColor="#2C2C40"
              key={`range-ticker-${rangeTicker}`}
              onChange={setRangeBetAmount}
            />
          </div> */}
        </div>
      </div>
    </div>
  );
};

export { UpgraderGameInput };
