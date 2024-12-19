"use client";

import type { AnimationPlaybackControls } from "framer-motion";
import { motion, useAnimate, useSpring } from "framer-motion";
import Image from "next/image";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import { useAppStore } from "@/features/app/store";
import { numberToBgColor, numberToColor } from "@/utils/number-to-color";
import { settings } from "@/utils/settings";

// Enhanced constants for better animation feel
const DURATION = 8; // Base duration in seconds
const TILE_SIZE = 126;
const REPLICATOR_COUNT = 10;
const HIGHLIGHT_DURATION = 1500;

// Existing types and configs remain the same
type SnowConfig = [number, "left" | "top" | "right"];
interface SnowProps {
  number: number;
}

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

// Enhanced SpinnerTile with spring animation
const SpinnerTile = memo(
  ({ number, isHighlighted }: { number: number; isHighlighted: boolean }) => {
    const imagePath =
      settings.eventMode === "xmas"
        ? `/assets/v2/roulette/xmas/${numberToColor(number)}.svg`
        : `/assets/v2/roulette/${numberToColor(number)}.svg`;

    return (
      <div
        className={twMerge(
          "relative mx-[7px] my-[15px] inline-block aspect-square h-[112px] rounded-sm",
          numberToBgColor(number),
        )}
      >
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
            className="w-8"
          />
        </motion.div>
        <RandomSnow number={number} />
      </div>
    );
  },
);

SpinnerTile.displayName = "SpinnerTile";

// RandomSnow component remains the same
const RandomSnow = memo(({ number }: SnowProps) => {
  if (settings.eventMode !== "xmas") return null;

  const snowType = SNOW_CONFIGS.find(([mod]) => number % mod === 0);
  if (!snowType) return null;

  const [, position] = snowType;
  return (
    <Image
      key={position}
      src={`/assets/v2/xmas/snow_${position}_sm.webp`}
      alt="snow"
      width={256}
      height={256}
      className={`absolute ${position === "top" ? "w-24" : "w-8"} h-8`}
      style={SNOW_POSITIONS[position]}
    />
  );
});

RandomSnow.displayName = "RandomSnow";

const Game = () => {
  const { round, startingAt, history } = useRouletteContext();
  const [showSelector, setShowSelector] = useState(false);

  const spinnerIndexes = useMemo(
    () => [1, 14, 2, 13, 3, 12, 4, 0, 11, 5, 10, 6, 9, 7, 8],
    [],
  );

  const { getServerTime } = useAppStore(
    useShallow((state) => ({
      getServerTime: state.getServerTime,
    })),
  );

  const [scope, animate] = useAnimate();
  const [highlightedTile, setHighlightedTile] = useState<number | null>(null);
  const x = useSpring(0, { damping: 20, stiffness: 100 });
  const animationRef = useRef<AnimationPlaybackControls | null>(null);

  const spin = async (roll: number) => {
    if (animationRef.current) {
      animationRef.current.stop();
    }

    const resultIndex = spinnerIndexes.indexOf(roll);
    const distance = 75 * TILE_SIZE + resultIndex * TILE_SIZE + TILE_SIZE / 2;
    const elapsedTime = (getServerTime() - startingAt) / 1000;

    const progress = Math.min(elapsedTime / DURATION, 1);

    const initialX = -(distance * progress) - 15 * TILE_SIZE;
    const randomOffset = Math.floor(Math.random() * TILE_SIZE) - TILE_SIZE / 2;

    const remainingDuration = Math.max(DURATION - elapsedTime, 0);

    if (remainingDuration < 1) {
      x.set(-distance);

      return;
    }

    setShowSelector(true);

    x.set(Math.min(initialX, -distance));

    animationRef.current = animate(
      scope.current,
      {
        x: -distance + randomOffset,
      },
      {
        duration: remainingDuration,
        ease: [0, 0, 0.28, 1],
      },
    );

    animationRef.current.play();

    // await animate
    //   scope.current,
    //   {
    //     x: -distance,
    //   },
    //   {
    //     duration: 0.3,
    //     ease: [0, 0, 0.28, 1],
    //   },
    // );

    setHighlightedTile(roll);
    setShowSelector(false);

    const timeoutId = setTimeout(() => {
      setHighlightedTile(null);
    }, HIGHLIGHT_DURATION);

    return () => clearTimeout(timeoutId);
  };

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden && round.result) {
        spin(round.result);
      } else if (document.hidden && animationRef.current) {
        animationRef.current?.stop();
      }
    };

    const handleFocus = () => {
      if (round.result) {
        spin(round.result);
      }
    };

    // Add event listeners
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("focus", handleFocus);

    // Cleanup
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", handleFocus);
    };
  }, [round.result]);

  useEffect(() => {
    if (round.result !== null && round.result !== undefined) {
      spin(round.result);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round.result]);

  useEffect(() => {
    if (round.state === "PREPARATION") {
      const offset =
        15 * TILE_SIZE +
        spinnerIndexes.indexOf(history[0]) * TILE_SIZE +
        TILE_SIZE / 2;

      x.set(-offset);
    }
  }, [history, round.state, spinnerIndexes, x]);

  return (
    <div className="relative mt-2 h-[142px] w-full overflow-hidden whitespace-nowrap">
      <div className="flex h-[142px] items-center justify-center overflow-hidden rounded-md border border-gray-secondary bg-dark-main shadow-inner">
        <motion.div
          className="flex h-full w-0 translate-x-[-1674px] items-center"
          ref={scope}
          style={{ x }}
        >
          {Array.from({ length: REPLICATOR_COUNT }, (_, replicator) => (
            <div className="items-replicator" key={replicator}>
              {spinnerIndexes.map((number) => (
                <SpinnerTile
                  key={`spinner-el-${number}`}
                  number={number}
                  isHighlighted={number === highlightedTile}
                />
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* <div className="absolute inset-y-0 left-0 w-2/5 bg-roulette-gradient" />
      <div className="absolute inset-y-0 -right-2 w-2/5 -scale-x-100 bg-roulette-gradient" /> */}
      <div
        className={twMerge(
          "z-100 absolute top-1/2 left-1/2 h-[135px] w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-main opacity-1ransition-all duration-300 drop-shadow-lg",
        )}
      />
    </div>
  );
};

export { Game };
