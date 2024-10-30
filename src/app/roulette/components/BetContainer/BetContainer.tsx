"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import { useAppContext } from "@/contexts/AppContext/AppContext";
import {
  ERouletteColors,
  ERouletteStates,
} from "@/contexts/RouletteContext/types";

import { Loader } from "@/app/roulette/components/BetContainer/Loader";

import { Button } from "@/components/Button";
import { BetAnimatedNumber } from "@/components/BetAnimatedNumber";

import { rouletteColors } from "@/app/roulette/constants/colors";

import "@/app/roulette/components/BetContainer/BetContainer.scss";
import { BetItem } from "@/components/BetItem/BetItem";
import { numberToColor } from "@/utils/numberToColor";
import { generateSha256Hash } from "@/utils/generateSha256Hash";
import { Header } from "../Header";

const BetContainer = () => {
  const { me, isMobile } = useAppContext();
  const { round, placeBet, betAmount } = useRouletteContext();

  const [winningColor, setWinningColor] = useState<string>("");

  const calculateColorTotalAmount = (color: ERouletteColors) => {
    let bets = round.bets[color];
    let amount = Object.keys(bets).reduce((sum, key) => {
      sum += bets[key].amount;
      return sum;
    }, 0);

    return round.state === ERouletteStates.FINISHED
      ? winningColor == color
        ? amount * (color == "GOLD" ? 14 : 2)
        : 0
      : amount;
  };

  useEffect(() => {
    if (!round.result) return;

    setWinningColor(numberToColor(round.result).toUpperCase());
  }, [round.result]);

  const getBetsWithColor = (color: ERouletteColors) => {
    const bets = round.bets[color];

    return Object.keys(bets)
      .map((key) => bets[key])
      .sort((a, b) => b.amount - a.amount);
  };

  return (
    <div className="scoped-class-games-roulette-bet-container">
      <div className="bet-container">
        {Object.values(ERouletteColors).map((color) => {
          const lowerColor = color.toLowerCase();

          return (
            <div
              key={`bet-container-${color}`}
              className={`${color} ${`betColor${color}`}`}
            >
              <Button
                onClick={() => placeBet(color)}
                className={`roulette roulette-${color.toLowerCase()}`}
                disabled={
                  round.state !== ERouletteStates.PREPARATION ||
                  !betAmount ||
                  betAmount <= 0
                }
              >
                <div className="color">
                  <Image
                    width={26}
                    height={26}
                    src={`/assets/img/games/roulette/${color.toLowerCase()}-icon.svg`}
                    alt={`${color} icon`}
                  />
                  <span>PLACE BET</span>
                </div>
                <div className="multiplier">
                  x{rouletteColors[color].multiplier}
                </div>
                <div className={`bet-all bet-${color.toLowerCase()}`}></div>
              </Button>

              {!isMobile && (
                <div key={`bets-container-${lowerColor}`}>
                  <div className="mini-title">
                    <div className="title-label">
                      <Image
                        width={20}
                        height={20}
                        src={`/assets/img/games/roulette/${lowerColor}-count.svg`}
                        alt={`${lowerColor} count`}
                      />
                      <span className={`bet-color-${lowerColor}`}>
                        {color} BETS
                      </span>
                    </div>
                    <div className="amount">
                      <span className="gradient-primary">
                        <BetAnimatedNumber
                          value={calculateColorTotalAmount(color)}
                        />
                      </span>
                      <Image
                        width={12}
                        height={12}
                        src="/assets/img/app/chips.svg"
                        alt="Chips"
                      />
                    </div>
                  </div>

                  <div className="bets">
                    {getBetsWithColor(color).length === 0 &&
                      round.state === "PREPARATION" && <Loader />}

                    {getBetsWithColor(color).map((bet) => (
                      <BetItem
                        key={`bet-${color}-${bet.id}`}
                        bet={bet}
                        finalized={round.state === ERouletteStates.FINISHED}
                        blink={round.state === ERouletteStates.FINISHED}
                        mine={
                          bet.isAnon
                            ? bet.id === generateSha256Hash(me?.id ?? "")
                            : bet.id === me?.id
                        }
                        multiplier={color.toUpperCase() === "GOLD" ? 14 : 2}
                        won={
                          round.state === ERouletteStates.FINISHED
                            ? numberToColor(round.result || 0).toUpperCase() ===
                              color.toUpperCase()
                            : false
                        }
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {isMobile && <Header />}
      {isMobile && (
        <div>
          {Object.values(ERouletteColors).map((color) => {
            const lowerColor = color.toLowerCase();

            return (
              <div key={`bets-container-${lowerColor}`}>
                <div className="mini-title">
                  <div className="title-label">
                    <Image
                      width={20}
                      height={20}
                      src={`/assets/img/games/roulette/${lowerColor}-count.svg`}
                      alt={`${lowerColor} count`}
                    />
                    <span className={`bet-color-${lowerColor}`}>
                      {color} BETS
                    </span>
                  </div>
                  <div className="amount">
                    <span className="gradient-primary">
                      <BetAnimatedNumber
                        value={calculateColorTotalAmount(color)}
                      />
                    </span>
                    <Image
                      width={12}
                      height={12}
                      src="/assets/img/app/chips.svg"
                      alt="Chips"
                    />
                  </div>
                </div>

                <div className="bets">
                  {getBetsWithColor(color).length === 0 &&
                    round.state === "PREPARATION" && <Loader />}

                  {getBetsWithColor(color).map((bet) => (
                    <BetItem
                      key={`bet-${color}-${bet.id}`}
                      bet={bet}
                      finalized={round.state === ERouletteStates.FINISHED}
                      blink={round.state === ERouletteStates.FINISHED}
                      mine={
                        bet.isAnon
                          ? bet.id === generateSha256Hash(me?.id ?? "")
                          : bet.id === me?.id
                      }
                      multiplier={color.toUpperCase() === "GOLD" ? 14 : 2}
                      won={
                        round.state === ERouletteStates.FINISHED
                          ? numberToColor(round.result || 0).toUpperCase() ===
                            color.toUpperCase()
                          : false
                      }
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export { BetContainer };
