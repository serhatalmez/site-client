"use client";

import { motion, useAnimate, useMotionValue } from "framer-motion";
import Image from "next/image";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import { useAppStore } from "@/features/app/store";
import { numberToBgColor, numberToColor } from "@/utils/number-to-color";
import { settings } from "@/utils/settings";

import HeaderTimer from "./header-timer";

// Constants moved outside to prevent recreations
const DURATION = 8;
const TILE_SIZE =
  typeof window !== "undefined" && window.innerWidth < 768 ? 80 : 126;
const REPLICATOR_COUNT = 10;
const HIGHLIGHT_DURATION = 1500;
const SPINNER_INDEXES = [1, 14, 2, 13, 3, 12, 4, 0, 11, 5, 10, 6, 9, 7, 8];

// Snow effect constants
type SnowConfig = [number, "left" | "top" | "right"];

const SNOW_POSITIONS = {
  left: { top: "-8px", left: "-4px" },
  top: { top: "-8px", left: "8px" },
  right: { top: "-8px", right: "-6px" },
} as const;

const SNOW_CONFIGS: SnowConfig[] = [
  [3.5, "left"],
  [2, "top"],
  [1.5, "right"],
];

// Pre-compute image paths
const getImagePath = (number: number) => {
  return settings.eventMode === "xmas"
    ? `https://cdn.csgold.bet/assets/v2/roulette/xmas/${numberToColor(number)}.svg`
    : `https://cdn.csgold.bet/assets/v2/roulette/${numberToColor(number)}.svg`;
};

const getBlurColor = (number: number) => {
  const color = numberToColor(number);

  switch (color) {
    case "red":
      return "bg-white";
    case "black":
      return "bg-[#343940]";
    default:
      return "bg-white";
  }
};

const IMAGE_PATHS = SPINNER_INDEXES.reduce(
  (acc, number) => {
    acc[number] = getImagePath(number);
    return acc;
  },
  {} as Record<number, string>,
);

// Optimized Snow component
const RandomSnow = memo(({ number }: { number: number }) => {
  if (settings.eventMode !== "xmas") return null;

  const snowConfig = SNOW_CONFIGS.find(([mod]) => number % mod === 0);
  if (!snowConfig) return null;

  const [, position] = snowConfig;
  const style = SNOW_POSITIONS[position];

  return (
    <Image
      key={position}
      src={`https://cdn.csgold.bet/assets/v2/xmas/snow_${position}_sm.webp`}
      alt="snow"
      width={256}
      height={256}
      className={`absolute ${position === "top" ? "w-24" : "w-8"} -8`}
      style={style}
      loading="eager"
    />
  );
});

RandomSnow.displayName = "RandomSnow";

// Optimized SpinnerTile
interface SpinnerTileProps {
  number: number;
  isHighlighted: boolean;
  isSpinning?: boolean;
}

const SpinnerTile = memo(
  ({ number, isHighlighted, isSpinning }: SpinnerTileProps) => {
    const imagePath = IMAGE_PATHS[number];

    return (
      <div
        className={twMerge(
          "relative overflow-hidden mx-1 my-3 mb-2 lg:mx-[7px] lg:my-[15px] inline-block aspect-square h-[112px] max-lg:h-[72px] rounded-sm transition-shadow duration-200",
          numberToBgColor(number),
          !isSpinning && "!shadow-none lg:!mt-5",
          typeof window !== "undefined" &&
            window.innerWidth < 768 &&
            "!shadow-none",
        )}
      >
        {!isSpinning && (
          <div className="absolute top-0 left-0 z-10 size-full bg-black/40" />
        )}

        <div
          className={twMerge(
            "absolute -left-2 -top-2 h-8 w-1/2 blur-[15px] opacity-50",
            getBlurColor(number),
          )}
        />
        <div
          className={twMerge(
            "absolute -right-2 -bottom-2 h-8 w-1/2 blur-[15px] opacity-50",
            getBlurColor(number),
          )}
        />
        {isHighlighted && (
          <motion.div
            initial={{ transform: "translateX(-25px)" }}
            animate={{ transform: "translateX(145px)" }}
            exit={{ scale: 0 }}
            transition={{ duration: 0.4 }}
            className={twMerge(
              "absolute w-2 h-full origin-center bg-white/80 blur-lg z-50 ",
              numberToColor(number) === "red" && "bg-black/80",
              numberToColor(number) === "gold" && "bg-white blur-md",
            )}
          ></motion.div>
        )}
        <motion.div
          className={twMerge(
            "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300",
            isHighlighted && "drop-shadow-lg scale-150",
          )}
        >
          <Image
            width={48}
            height={48}
            src={imagePath}
            alt={`${numberToColor(number)} inner`}
            className="w-6 lg:w-8"
            loading="eager"
          />
        </motion.div>
        <RandomSnow number={number} />
      </div>
    );
  },
);

SpinnerTile.displayName = "SpinnerTile";

// Replicator component to reduce rerenders
const Replicator = memo(
  ({
    highlightedTile,
    isSpinning,
  }: {
    highlightedTile: number | null;
    isSpinning: boolean;
  }) => (
    <div className="items-replicator">
      {SPINNER_INDEXES.map((number) => (
        <SpinnerTile
          key={`spinner-el-${number}`}
          number={number}
          isHighlighted={number === highlightedTile}
          isSpinning={isSpinning}
        />
      ))}
    </div>
  ),
);

Replicator.displayName = "Replicator";

// Main Game component
const Game = () => {
  const { round, startingAt, history } = useRouletteContext();
  const [scope, animate] = useAnimate();
  const [highlightedTile, setHighlightedTile] = useState<number | null>(null);
  const x = useMotionValue(0);

  const { getServerTime } = useAppStore(
    useShallow((state) => ({
      getServerTime: state.getServerTime,
    })),
  );

  const spin = useCallback(
    async (roll: number) => {
      const resultIndex = SPINNER_INDEXES.indexOf(roll);
      const distance = 75 * TILE_SIZE + resultIndex * TILE_SIZE + TILE_SIZE / 2;
      const elapsedTime = (getServerTime() - startingAt) / 1000;
      const progress = Math.min(elapsedTime / DURATION, 1);
      const initialX = -(distance * progress) - 15 * TILE_SIZE;
      const randomOffset =
        Math.floor(Math.random() * TILE_SIZE) - TILE_SIZE / 2;
      const remainingDuration = Math.max(DURATION - elapsedTime, 0);

      x.set(initialX);

      await animate(
        scope.current,
        { x: -distance + randomOffset },
        { duration: remainingDuration, ease: [0, 0, 0.28, 1] },
      );

      await animate(
        scope.current,
        { x: -distance },
        { duration: 0.3, ease: [0, 0, 0.28, 1] },
      );

      setHighlightedTile(roll);

      setTimeout(() => {
        setHighlightedTile(null);
      }, HIGHLIGHT_DURATION);
    },
    [animate, getServerTime, scope, startingAt, x],
  );

  useEffect(() => {
    if (round.result !== null && round.result !== undefined) {
      spin(round.result);
    }
  }, [round.result, spin]);

  useEffect(() => {
    if (round.state === "PREPARATION") {
      const offset =
        15 * TILE_SIZE +
        SPINNER_INDEXES.indexOf(history[0]) * TILE_SIZE +
        TILE_SIZE / 2;
      x.set(-offset);
    }
  }, [history, round.state, x]);

  // Memoize replicators
  let diff = startingAt - getServerTime();
  if (diff < 0) diff = 0;
  const replicators = useMemo(
    () =>
      Array.from({ length: REPLICATOR_COUNT }, (_, index) => (
        <Replicator
          key={index}
          highlightedTile={highlightedTile}
          isSpinning={(parseFloat(((diff / 15000) * 100).toFixed(2)) || 0) < 3}
        />
      )),
    [diff, highlightedTile],
  );

  return (
    <div className="relative h-[142px] w-full overflow-hidden whitespace-nowrap max-lg:h-[90px] md:mt-9">
      <div className="flex h-[142px] items-center justify-center overflow-hidden rounded-md border border-gray-secondary bg-dark-main shadow-inner max-lg:h-[90px]">
        <div className="absolute top-0 left-0 z-10 opacity-50 size-full bg-roulette-gradient" />
        <div className="absolute top-0 left-0 z-10 rotate-180 opacity-50 size-full bg-roulette-gradient" />

        <motion.div
          className="flex h-full w-0 translate-x-[-1674px] items-center"
          ref={scope}
          style={{ x }}
        >
          {replicators}
        </motion.div>
      </div>
      <div className="absolute top-0 left-0 items-center justify-center size-full">
        <HeaderTimer />
      </div>
      {round.state === "SPINNING" && (
        <div className="absolute left-1/2 top-1/2 h-[188.57px] w-[2px] -translate-x-1/2 -translate-y-1/2 rounded-[1px] bg-white-fade-to-background opacity-100" />
      )}
    </div>
  );
};

export { Game };
