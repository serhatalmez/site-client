"use client";

import React, { useState } from "react";
import { ICrashBet } from "@/features/crash/types";
import { Button } from "@/components/Button";
import { BetItem } from "@/components/BetItem/BetItem"; // Assume this is your BetItem component
import { BetInput } from "@/components/BetInput"; // Assume this is your BetInput component
import { useCrashContext } from "@/contexts/CrashContext/CrashContext";
import { useAppContext } from "@/contexts/AppContext/AppContext";
import { cashOutBet, placeBet } from "@/features/crash/domains";
import "@/app/crash/components/Bets/Bets.scss";
import Image from "next/image";

const CrashGameBets = () => {
  const { round, betAmount, setBetAmount, autoCashOut, setAutoCashOut } =
    useCrashContext();
  const { me } = useAppContext();
  const [autoCashOutText, setAutoCashOutText] = useState("");

  const bets = Object.keys(round.bets)
    .reduce((arr: any[], key: string) => {
      arr.push(round.bets[key]);
      return arr;
    }, [])
    .sort((a, b) => b.amount - a.amount);

  const totalBetAmount = bets.reduce((sum: number, el: any) => {
    sum += el.amount;
    return sum;
  }, 0);

  const totalCashedOutAmount = bets
    .filter((bet: any) => bet.cashedOut)
    .reduce((sum: number, el: any) => {
      sum += Math.floor(el.amount * el.cashedOut);
      return sum;
    }, 0);

  const userHasBet = () => (me ? round.bets[me.id] : false); // Assuming `user` is globally available

  const getUserBet = (): ICrashBet | undefined => {
    return me ? round.bets[me.id] : undefined;
  };

  const bet = async () => {
    await placeBet(betAmount, autoCashOut);
  };

  const cashOut = async () => {
    await cashOutBet();
  };
  return (
    <div className="scoped-class-pages-games-crash-game-bets">
      <div className={`betting-container`}>
        <div
          className={
            round.state !== "PREPARATION" && userHasBet()
              ? `disable-clicks`
              : ""
          }
        >
          <BetInput
            betAmount={betAmount}
            onBetAmountChange={setBetAmount}
            type="label"
            disableExtraButtons={true}
          />
        </div>

        <div
          className={`${
            round.state !== "PREPARATION" && userHasBet()
              ? "disable-clicks"
              : ""
          } auto-cashout input-group gradient-border mt-4`}
        >
          <label className="gradient-border">Auto-Cashout</label>
          <div className={`icon`}>X</div>
          <input
            type="text"
            value={autoCashOutText}
            onChange={(e) => {
              const amount = e.target.value;

              if (!amount || amount.match(/^[1-9]\d*(\.\d{0,2})?$/)) {
                setAutoCashOutText(amount);
              }
            }}
            onBlur={() => {
              const parsedAmount = parseFloat(autoCashOutText);
              setAutoCashOut(isNaN(parsedAmount) ? 0 : parsedAmount);
            }}
          />
          <div className={`general-button`}>
            <Button
              onClick={() => {
                setAutoCashOutText("");
                setAutoCashOut(0);
              }}
            >
              CLEAR
            </Button>
          </div>
        </div>

        {round.state !== "ROLLING" || !userHasBet() ? (
          <Button className={`bet-place-cash-button`} onClick={() => bet()}>
            <span>PLACE BET</span>
          </Button>
        ) : (
          <Button onClick={cashOut} className={`bet-place-cash-button`}>
            {!round.bets[me?.id || ""].cashedOutAt ? (
              <span className="gradient-primary ffont">
                CASH OUT
                <Image
                  width={30}
                  height={30}
                  src="/assets/img/app/chips.svg"
                  alt="Chips"
                />
                <span>
                  {Math.floor(
                    round.bets[me?.id || ""].amount * round.currentMultiplier
                  )}
                </span>
              </span>
            ) : (
              <span>CASHED OUT AT {round.bets[me?.id || ""].cashedOutAt}x</span>
            )}
          </Button>
        )}

        <div className={`info`}>
          <span>ALL BETS</span>
          <span className="gradient-primary">
            <span>
              {round.state === "PREPARATION"
                ? totalBetAmount
                : totalCashedOutAmount}
            </span>
            <Image
              width={30}
              height={30}
              src="/assets/img/app/chips.svg"
              alt="Chips"
            />
          </span>
        </div>

        <div className={`bets`}>
          {bets.map((bet: any, index: number) => (
            <BetItem
              key={`bet-${bet.id}-${index}`}
              bet={bet}
              mine={me?.id === bet.id}
              disableLevels={true}
              finalized={round.state === "CRASHED" || bet.cashedOut}
              won={bet.cashedOut}
              blink={true}
              multiplier={bet.cashedOut}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export { CrashGameBets };
