"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import { useAppStore } from "@/features/app/store";
import { cn } from "@/lib/utils";
import { numberToBgColor, numberToColor } from "@/utils/number-to-color";

import HeaderTimer from "./header-timer";

const DURATION = 8;
const TILE_SIZE =
  typeof window !== "undefined" && window.innerWidth < 768 ? 80 : 126;
const REPLICATOR_COUNT = 15;
const HIGHLIGHT_DURATION = 1500;
const SPINNER_INDEXES = [
  1, 14, 2, 13, 3, 12, 4, 15, 0, 16, 11, 5, 10, 6, 9, 7, 8,
];

const GOLD_POSITION = 8;

const getImagePath = (number: number) => {
  return `https://cdn.csgold.bet/assets/v2/roulette/v2.2/${numberToColor(number)}-counter.svg`;
};

const getBlurColor = (number: number) => {
  const color = numberToColor(number);

  switch (color) {
    case "bait":
      return "bg-[#D32F2F]";
    case "red":
      return "bg-[#F6F6F6]}";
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
          typeof window !== "undefined" &&
            window.innerWidth < 768 &&
            "!shadow-none",
        )}
      >
        {!isSpinning && (
          <div className="absolute left-0 top-0 z-10 size-full bg-black/40" />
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

        <motion.div
          className={twMerge(
            "z-10 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300",
            isHighlighted && "drop-shadow-lg scale-150",
          )}
        >
          <Image
            width={48}
            height={48}
            src={imagePath}
            alt={`${numberToColor(number)} inner`}
            className="z-10 w-6 lg:w-8"
            loading="eager"
          />
        </motion.div>
        {isHighlighted && (
          <motion.div
            className="z-1 absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white"
            initial={{
              width: 0,
              height: 0,
              opacity: 0.7,
              boxShadow: "0 0 10px 5px rgba(255, 255, 255, 0.5)",
            }}
            animate={{
              width: ["0%", "150%"],
              height: ["0%", "150%"],
              opacity: [0.7, 0],
              boxShadow: [
                "0 0 10px 5px rgba(255, 255, 255, 0.5)",
                "0 0 20px 10px rgba(255, 255, 255, 0)",
              ],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              repeatDelay: 0.5,
            }}
          />
        )}
      </div>
    );
  },
);

SpinnerTile.displayName = "SpinnerTile";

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

const Game = () => {
  const { round, startingAt } = useRouletteContext();
  const scope = useRef<HTMLDivElement>(null);
  const [highlightedTile, setHighlightedTile] = useState<number | null>(null);
  const [hasReset, setHasReset] = useState(false);
  const previousRoundState = useRef(round.state);

  const { getServerTime } = useAppStore(
    useShallow((state) => ({
      getServerTime: state.getServerTime,
    })),
  );

  const getGoldCenterOffset = () => {
    const k = Math.floor(REPLICATOR_COUNT / 2);
    const goldIndex = k * SPINNER_INDEXES.length + GOLD_POSITION;
    return goldIndex * TILE_SIZE + TILE_SIZE / 2;
  };

  const resetToGold = useCallback(() => {
    if (!scope.current) return;

    const transformValue = scope.current.style.transform;
    const translateXMatch = transformValue.match(/translateX\(([^)]+)\)/);

    if (translateXMatch) {
      const translateXStr = translateXMatch[1];
      const translateXValue = parseFloat(translateXStr);

      const current_offset = -translateXValue;

      const winning_index = Math.floor(current_offset / TILE_SIZE);

      const k = Math.round((winning_index - 8) / 17);
      const clamped_k = Math.max(0, Math.min(k, 14));

      const gold_index = 8 + clamped_k * 17;

      const gold_offset = gold_index * TILE_SIZE + TILE_SIZE / 2;

      scope.current.style.transition = `transform 1s cubic-bezier(0.25, 0.1, 0.25, 1)`;
      scope.current.style.transform = `translateX(-${gold_offset}px)`;

      setHasReset(true);
    } else {
    }
  }, []);

  const spin = useCallback(
    async (roll: number) => {
      setHasReset(false);

      const resultIndex = SPINNER_INDEXES.indexOf(roll);
      const elapsedTime = (getServerTime() - startingAt) / 1000;

      const cycles = 11;
      const distance = (17 * cycles + resultIndex) * TILE_SIZE + TILE_SIZE / 2;
      const goldOffset = getGoldCenterOffset();
      const progress = Math.min(elapsedTime / DURATION, 1);
      const initialX = -(distance * progress) - goldOffset;

      const randomOffset =
        Math.floor(Math.random() * TILE_SIZE) - TILE_SIZE / 2;
      const remainingDuration = Math.max(DURATION - elapsedTime, 0);

      if (!scope.current) return;

      scope.current.style.transition = `transform 0.3s cubic-bezier(0, 0, 0.28, 1)`;
      scope.current.style.transform = `translateX(${initialX}px)`;

      setTimeout(() => {
        if (!scope.current) return;

        scope.current.style.transition = `transform ${remainingDuration - 1.5}s cubic-bezier(0, 0, 0.28, 1)`;
        scope.current.style.transform = `translateX(${-distance + randomOffset}px)`;

        setTimeout(
          () => {
            if (!scope.current) return;

            scope.current.style.transition = `transform 0.3s cubic-bezier(0, 0, 0.28, 1)`;
            scope.current.style.transform = `translateX(${-distance}px)`;

            setTimeout(() => {
              setHighlightedTile(roll);
            }, 300);

            setTimeout(() => {
              setHighlightedTile(null);
            }, HIGHLIGHT_DURATION);
          },
          remainingDuration * 1000 - 1300,
        );
      }, 350);
    },
    [getServerTime, startingAt],
  );

  useEffect(() => {
    if (
      previousRoundState.current !== "PREPARATION" &&
      round.state === "PREPARATION" &&
      !hasReset
    ) {
      resetToGold();
    }

    previousRoundState.current = round.state;
  }, [round.state, resetToGold, hasReset]);

  useEffect(() => {
    if (round.state === "FINISHED" && !hasReset) {
      const resetTimer = setTimeout(() => {
        resetToGold();
      }, HIGHLIGHT_DURATION + 300);

      return () => clearTimeout(resetTimer);
    }
  }, [round.state, resetToGold, hasReset]);

  useEffect(() => {
    if (round.result !== null && round.result !== undefined) {
      spin(round.result);
    }
  }, [round.result, spin]);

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
  const initialGoldOffset = useMemo(() => {
    const k = Math.floor(REPLICATOR_COUNT / 2);

    const goldIndex = k * SPINNER_INDEXES.length + GOLD_POSITION;

    const goldOffset = goldIndex * TILE_SIZE + TILE_SIZE / 2;

    return -goldOffset;
  }, []);

  return (
    <div className="relative h-[142px] w-full overflow-hidden whitespace-nowrap max-lg:h-[90px] md:mt-9">
      <div className="flex h-[142px] items-center justify-center overflow-hidden rounded-md border border-gray-secondary bg-dark-main shadow-inner max-lg:h-[90px]">
        <div className="absolute left-0 top-0 z-10 size-full bg-roulette-gradient opacity-50" />
        <div className="absolute left-0 top-0 z-10 size-full rotate-180 bg-roulette-gradient opacity-50" />

        <div
          className={cn("flex h-full w-0 items-center")}
          style={{ transform: `translateX(${initialGoldOffset}px)` }}
          ref={scope}
        >
          {replicators}
        </div>
      </div>
      <div className="absolute left-0 top-0 size-full items-center justify-center">
        <HeaderTimer />
      </div>
      {round.state === "SPINNING" && (
        <div className="absolute left-1/2 top-1/2 h-[188.57px] w-[2px] -translate-x-1/2 -translate-y-1/2 rounded-[1px] bg-white-fade-to-background opacity-100" />
      )}
    </div>
  );
};

export { Game };
