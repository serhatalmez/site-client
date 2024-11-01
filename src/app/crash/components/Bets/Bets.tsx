"use client";

import React, { useEffect, useState } from "react";
import { ICrashBet } from "@/features/crash/types";
import { Button } from "@/components/Button";
import { BetItem } from "@/components/BetItem/BetItem"; // Assume this is your BetItem component
import { BetInput } from "@/components/BetInput"; // Assume this is your BetInput component
import { useCrashContext } from "@/contexts/CrashContext/CrashContext";
import { useAppContext } from "@/contexts/AppContext/AppContext";
import { cashOutBet, placeBet } from "@/features/crash/domains";
import "@/app/crash/components/Bets/Bets.scss";
import Image from "next/image";
import { generateSha256Hash } from "@/utils/generateSha256Hash";
import { CrashHistory } from "../History";

const CrashGameBets = () => {
  const { round, betAmount, setBetAmount, placeBet, setAutoCashOut } =
    useCrashContext();
  const { me, isMobile } = useAppContext();
  const [autoCashOutText, setAutoCashOutText] = useState("");
  const [userHasBet, setUserHasBet] = useState(false);
  const [userBet, setUserBet] = useState<ICrashBet | undefined>(undefined);

  useEffect(() => {
    if (me) {
      setUserHasBet(
        Boolean(round.bets[me.isAnon ? generateSha256Hash(me.id) : me.id])
      );

      setUserBet(round.bets[me.isAnon ? generateSha256Hash(me.id) : me.id]);
    } else {
      setUserHasBet(false);
      setUserBet(undefined);
    }
  }, [me, round]);

  const bets = Object.keys(round.bets)
    .reduce((arr: ICrashBet[], key: string) => {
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

  const cashOut = async () => {
    await cashOutBet();
  };

  return (
    <div className="scoped-class-pages-games-crash-game-bets">
      {isMobile && <CrashHistory />}
      <div className={`betting-container`}>
        <div
          className={
            round.state !== "PREPARATION" && userHasBet ? `disable-clicks` : ""
          }
        >
          <BetInput
            betAmount={betAmount}
            onBetAmountChange={setBetAmount}
            maxAmount={1500}
            type="label"
            disableExtraButtons={true}
          />
        </div>

        <div
          className={`${
            round.state !== "PREPARATION" && userHasBet ? "disable-clicks" : ""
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
                setAutoCashOut(null);
              }}
            >
              CLEAR
            </Button>
          </div>
        </div>

        {round.state !== "ROLLING" || !userHasBet ? (
          <Button
            className={`bet-place-cash-button`}
            onClick={placeBet}
            disabled={!betAmount || betAmount <= 0}
          >
            <span>PLACE BET</span>
          </Button>
        ) : (
          <Button
            onClick={cashOut}
            disabled={userBet?.cashedOutAt !== undefined ? true : false}
            className={`bet-place-cash-button`}
          >
            {userBet && !userBet?.cashedOutAt ? (
              <span className="gradient-primary ffont">
                CASH OUT
                <Image
                  width={30}
                  height={30}
                  src="/assets/img/app/chips.svg"
                  alt="Chips"
                />
                <span>
                  {((userBet?.amount ?? 0) * round.currentMultiplier).toFixed(
                    2
                  )}
                </span>
              </span>
            ) : (
              <span>CASHED OUT AT {userBet?.cashedOutAt}x</span>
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
              width={20}
              height={20}
              src="/assets/img/app/chips.svg"
              alt="Chips"
            />
          </span>
        </div>

        <div className={`bets`}>
          {bets.map((bet, index: number) => (
            <BetItem
              key={`bet-${bet.id}-${index}`}
              bet={bet}
              mine={
                bet.isAnon
                  ? bet.id === generateSha256Hash(me?.id ?? "")
                  : bet.id === me?.id
              }
              disableLevels={true}
              finalized={
                round.state === "CRASHED" || bet.cashedOutAt ? true : false
              }
              won={bet.cashedOutAt ? true : false}
              blink={true}
              multiplier={bet.cashedOutAt ?? 0}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export { CrashGameBets };
