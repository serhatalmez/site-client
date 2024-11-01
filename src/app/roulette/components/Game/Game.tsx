"use client";

import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import Image from "next/image";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";

import { useAppContext } from "@/contexts/AppContext";
import { numberToBgColor, numberToColor } from "@/utils/numberToColor";
import { twMerge } from "tailwind-merge";

const Game = () => {
  const { round, history, startingAt } = useRouletteContext();
  const { playSound, getServerTime } = useAppContext();
  const [spinnerIndexes] = useState<number[]>([
    1, 14, 2, 13, 3, 12, 4, 0, 11, 5, 10, 6, 9, 7, 8,
  ]);
  const [initialPosition, setInitialPosition] = useState<number>(0);

  const controls = useAnimation();
  const duration = 8; // Duration in seconds

  const spin = (roll: number) => {
    setInitialPosition(
      15 * 108 + spinnerIndexes.indexOf(history[0]) * 108 + 54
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
    <div className="scoped-class-games-roulette-game">
      <div className="relative h-[142px] w-full whitespace-nowrap">
        <div className="flex items-center justify-center overflow-hidden">
          <motion.div
            className="flex items-center w-0 h-full translate-x-[-1674px]"
            animate={controls}
            initial={{ x: -initialPosition }}
          >
            {[...Array(10)].map((_, replicator) => (
              <div className="items-replicator" key={replicator}>
                {spinnerIndexes.map((number) => (
                  <div
                    key={`spinner-el${number}`}
                    className={twMerge(
                      "h-[112px] aspect-square relative inline-block mx-[7px] my-[15px] rounded",
                      numberToBgColor(number)
                    )}
                  >
                    <Image
                      width={48}
                      height={48}
                      src={`/assets/v2/roulette/${numberToColor(
                        number
                      )}-icon.svg`}
                      alt={`${numberToColor(number)} inner`}
                      className="w-8 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                    />
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>

        <div className="absolute top-0 bottom-0 w-[40%] bg-roulette-gradient left-0"></div>
        <div className="absolute top-0 bottom-0 w-[40%] bg-roulette-gradient right-0 scale-x-[-1]"></div>
      </div>
    </div>
  );
};

export { Game };
