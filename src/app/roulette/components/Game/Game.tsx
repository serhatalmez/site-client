/* eslint-disable @typescript-eslint/ban-ts-comment */
"use client";

import { motion, useAnimate, useMotionValue } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

import { useAppContext } from "@/contexts/AppContext";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import { numberToBgColor, numberToColor } from "@/utils/numberToColor";
import { settings } from "@/utils/settings";

const Game = () => {
  const { round, history, startingAt, muted } = useRouletteContext();
  const { playSound, getServerTime, isSiteLoading } = useAppContext();
  const [spinnerIndexes] = useState<number[]>([
    1, 14, 2, 13, 3, 12, 4, 0, 11, 5, 10, 6, 9, 7, 8,
  ]);

  const [scope, animate] = useAnimate();
  const [highlightedTile, setHighlightedTile] = useState<number | null>(null);
  const x = useMotionValue(0);

  const duration = 8; // Duration in seconds
  const size = 126;

  const spin = async (roll: number) => {
    const resultIndex = spinnerIndexes.indexOf(roll);
    const distance = 75 * size + resultIndex * size + size / 2;
    const elapsedTime = (getServerTime() - startingAt) / 1000;

    const progress = Math.min(elapsedTime / duration, 1);

    const initialX = -(distance * progress) - 15 * size;
    const randomOffset = Math.floor(Math.random() * size) - size / 2;

    const remainingDuration = Math.max(duration - elapsedTime, 0);
    x.set(initialX);

    await animate(
      scope.current,
      {
        x: -distance + randomOffset,
      },
      {
        duration: remainingDuration,
        ease: [0, 0, 0.28, 1],
      },
    );

    await animate(
      scope.current,
      {
        x: -distance,
      },
      {
        duration: 0.3,
        ease: [0, 0, 0.28, 1],
      },
    );

    setHighlightedTile(roll);

    setTimeout(() => {
      setHighlightedTile(null);
    }, 1500);
  };

  useEffect(() => {
    if (round.result !== null && round.result !== undefined) {
      spin(round.result);
    }
  }, [round.result]);

  useEffect(() => {
    const offset =
      15 * size + spinnerIndexes.indexOf(history[0]) * size + size / 2;

    if (round.state === "PREPARATION") {
      x.set(-offset);
    }
  }, [history[0]]);

  type SnowConfig = [number, "left" | "top" | "right"];

  const RandomSnow = ({ number }: { number: number }) => {
    const positions = {
      left: { top: "-4px", left: "-4px" },
      top: { top: "-8px", left: "8px" },
      right: { top: "-8px", right: "-6px" },
    };

    const configs: SnowConfig[] = [
      [3.5, "left"],
      [2, "top"],
      [1.5, "right"],
    ];

    const snowType = configs.find(([mod]) => number % mod === 0);

    return (
      <>
        {settings.eventMode === "xmas" && snowType && (
          <Image
            key={snowType[1]}
            src={`/assets/v2/xmas/snow_${snowType[1]}_sm.webp`}
            alt="snow"
            width={16}
            height={16}
            className={`absolute ${snowType[1] === "top" ? "w-24" : "w-8"} h-8`}
            style={positions[snowType[1]]}
          />
        )}
      </>
    );
  };

  return (
    <div className="relative mt-2 h-[142px] w-full overflow-hidden whitespace-nowrap">
      <div className="flex items-center justify-center overflow-hidden">
        <motion.div
          className="flex h-full w-0 translate-x-[-1674px] items-center"
          ref={scope}
          style={{ x }}
        >
          {[...Array(10)].map((_, replicator) => (
            <div className="items-replicator" key={replicator}>
              {spinnerIndexes.map((number) => (
                <div
                  key={`spinner-el-${number}`}
                  id={`spinner-el-${number}`}
                  className={twMerge(
                    "relative mx-[7px] my-[15px] inline-block aspect-square h-[112px] rounded-lg",
                    isSiteLoading
                      ? "animate-pulse border-gray-17 bg-skeleton-gray"
                      : numberToBgColor(number),
                  )}
                >
                  {!isSiteLoading && (
                    <>
                      <Image
                        width={48}
                        height={48}
                        src={
                          settings.eventMode === "xmas"
                            ? `/assets/v2/roulette/xmas/${numberToColor(number)}.svg`
                            : `/assets/v2/roulette/${numberToColor(number)}.svg`
                        }
                        alt={`${numberToColor(number)} inner`}
                        className={twMerge(
                          "absolute left-1/2 top-1/2 w-8 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out",
                          number === highlightedTile &&
                            replicator === 5 &&
                            "scale-150",
                        )}
                      />

                      {number === highlightedTile && replicator === 5 && (
                        <Image
                          width={48}
                          height={48}
                          src={
                            settings.eventMode === "xmas"
                              ? `/assets/v2/roulette/xmas/${numberToColor(number)}.svg`
                              : `/assets/v2/roulette/${numberToColor(number)}.svg`
                          }
                          alt={`${numberToColor(number)} inner`}
                          className={twMerge(
                            "absolute left-1/2 top-1/2 w-8 -translate-x-1/2 -translate-y-1/2 scale-150 blur-md transition-all duration-300 ease-in-out",
                          )}
                        />
                      )}

                      <RandomSnow number={number} />
                      {/* {
                        settings.eventMode ===  "xmas" && number % 5 === 0  && (
                          <Image
                            src={`/assets/v2/xmas/snow_left_sm.webp`}
                            alt="snow"
                            width={16}
                            height={16}
                            className="absolute w-8 h-8 -top-1 -left-1"
                          />
                        )
                      }
                      {
                        settings.eventMode ===  "xmas" && number % 2 === 0  && (
                          <Image
                            src={`/assets/v2/xmas/snow_top_sm.webp`}
                            alt="snow"
                            width={16}
                            height={16}
                            className="absolute w-24 h-8 -top-2 left-3"
                          />
                        )
                      }

                      {
                        settings.eventMode ===  "xmas" && number % 7 === 0  && (
                          <Image
                            src={`/assets/v2/xmas/snow_right_sm.webp`}
                            alt="snow"
                            width={16}
                            height={16}
                            className="absolute w-24 h-8 -right-3 -top-2"
                          />
                        )
                      } */}
                    </>
                  )}
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute inset-y-0 left-0 w-2/5 bg-roulette-gradient" />
      <div className="absolute inset-y-0 -right-2 w-2/5 -scale-x-100 bg-roulette-gradient" />
      <div
        className={twMerge(
          "z-100 shadow-[0px 0px 10px rgba(0,0,0,0.5)] absolute -top-0 left-1/2 h-[40px] w-0.5 -translate-x-1/2 rounded-md bg-gradient-to-b from-primary to-primary",
          highlightedTile !== null && "hidden",
        )}
      />
    </div>
  );
};

export { Game };
