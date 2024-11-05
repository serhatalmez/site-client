/* eslint-disable @typescript-eslint/ban-ts-comment */
"use client";

import { motion, useAnimation } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

import { useAppContext } from "@/contexts/AppContext";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import { numberToBgColor, numberToColor } from "@/utils/numberToColor";

const Game = () => {
  const { round, history, startingAt } = useRouletteContext();
  const { playSound, getServerTime, isSiteLoading } = useAppContext();
  const [spinnerIndexes] = useState<number[]>([
    1, 14, 2, 13, 3, 12, 4, 0, 11, 5, 10, 6, 9, 7, 8,
  ]);
  const [initialPosition, setInitialPosition] = useState<number>(0);

  const controls = useAnimation();
  const duration = 8; // Duration in seconds

  const spin = (roll: number) => {
    setInitialPosition(
      15 * 108 + spinnerIndexes.indexOf(history[0]) * 108 + 54,
    );
    const resultIndex = spinnerIndexes.indexOf(roll);
    const distance = 75 * 108 + resultIndex * 108 + 54;
    const elapsedTime = (getServerTime() - startingAt) / 1000;

    const progress = Math.min(elapsedTime / duration, 1);

    const initialX = -(distance * progress) - 15 * 108;
    const randomOffset = Math.floor(Math.random() * 108) - 54;

    // Set initial position before animation starts
    controls.set({ x: initialX });
    const remainingDuration = Math.max(duration - elapsedTime, 0);
    let oldPosition: number = 0;

    // Start animation
    controls.start({
      x: -(distance + randomOffset),
      transition: {
        duration: remainingDuration,
        ease: [0, 0, 0.28, 1],
        onUpdate: (t: number) => {
          if (oldPosition === 0) {
            oldPosition = t;
          }
          const diff = Math.abs(oldPosition - t);

          if (diff > 120) {
            playSound("ROULETTE_TICK");
            oldPosition = t;
          }
        },
        onComplete: () => {
          controls.start({
            x: -distance,
            // @ts-ignore
            onComplete: () => {
              setTimeout(() => {
                const resetPos = 15 * 108 + resultIndex * 108 + 54;
                controls.set({ x: -resetPos });
              }, 1000);
            },
          });
        },
      },
    });
  };

  useEffect(() => {
    if (round.result !== null && round.result !== undefined) {
      spin(round.result);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round.result]);

  useEffect(() => {
    const offset = 15 * 108 + spinnerIndexes.indexOf(history[0]) * 108 + 54;

    if (round.state === "PREPARATION") {
      controls.set({ x: -offset });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [history[0]]);

  return (
    <div className="relative h-[142px] w-full overflow-hidden whitespace-nowrap">
      <div className="flex items-center justify-center overflow-hidden">
        <motion.div
          className="flex h-full w-0 translate-x-[-1674px] items-center"
          animate={controls}
          initial={{ x: -initialPosition }}
        >
          {[...Array(10)].map((_, replicator) => (
            <div className="items-replicator" key={replicator}>
              {spinnerIndexes.map((number) => (
                <div
                  key={`spinner-el${number}`}
                  className={twMerge(
                    "relative mx-[7px] my-[15px] inline-block aspect-square h-[112px] rounded-lg",
                    isSiteLoading
                      ? "animate-pulse border-gray-17 bg-skeleton-gray"
                      : numberToBgColor(number),
                  )}
                >
                  {!isSiteLoading && (
                    <Image
                      width={48}
                      height={48}
                      src={`/assets/v2/roulette/${numberToColor(number)}.svg`}
                      alt={`${numberToColor(number)} inner`}
                      className={
                        "absolute left-1/2 top-1/2 w-8 -translate-x-1/2 -translate-y-1/2"
                      }
                    />
                  )}
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute inset-y-0 left-0 w-2/5 bg-roulette-gradient" />
      <div className="absolute inset-y-0 -right-2 w-2/5 -scale-x-100 bg-roulette-gradient" />
      <div className="z-100 shadow-[0px 0px 10px rgba(0,0,0,0.5)] absolute left-1/2 top-0 h-1/2 w-1 -translate-x-1/2 rounded-md bg-gradient-to-b from-primary to-primary" />
      <div className="z-100 shadow-dark absolute left-1/2 top-0 translate-x-1/2 scale-y-150 border-[14px] border-x-transparent border-b-transparent border-t-primary" />
    </div>
  );
};

export { Game };
