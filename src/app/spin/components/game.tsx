"use client";
import Image from "next/image";
import { memo, useEffect, useMemo, useRef, useState } from "react";

// import { useShallow } from "zustand/react/shallow";
// import { useAppStore } from "@/features/app/store";
import { cn } from "@/lib/utils";
import { numberToBgColor } from "@/utils/number-to-color";

import type { IRouletteRound } from "../constants/types";
import { getBlurColor, getImagePath } from "./helpers/utils";

// import HeaderTimer from "./header-timer";

const SpinnerTile = memo(({ number }: { number: number }) => {
  // console.log("generating tile", number);
  const imagePath = getImagePath(number);
  const bgColor = numberToBgColor(number);

  return (
    <div
      className={cn(
        // `relative  mb-2 mt-2 inline-block h-[${112}px]
        // w-[${112}px] rounded-[50%]`, //relative overflow-hidden mx-1 my-3 mb-2  inline-block h-[112px] w-[112px]  rounded-sm
        `relative overflow-hidden mx-1 my-3 mb-2 lg:mx-[4px] lg:my-[12px] 
        inline-block aspect-square h-[112px] max-lg:h-[72px] 
        rounded-sm transition-shadow duration-200`,
        bgColor,
        // typeof window !== "undefined" &&
        // window.innerWidth < 768 &&
        // "!shadow-none",
      )}
    >
      <div
        className={cn(
          "absolute z-0 -left-2 -top-2 h-8 w-1/2 blur-[15px] opacity-50",
          getBlurColor(number),
        )}
      />
      <div
        className={cn(
          "absolute z-0 -right-2 -bottom-2 h-8 w-1/2 blur-[15px] opacity-50",
          getBlurColor(number),
        )}
      />

      <div
        className={cn(
          "z-10 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300",
        )}
      >
        <Image
          width={32}
          height={32}
          src={imagePath}
          alt={`spin-tile`}
          className="z-10 w-6 lg:w-8"
          loading="eager"
        />
      </div>
    </div>
  );
});

SpinnerTile.displayName = "SpinnerTile";

const Game = ({
  round,
  startingAt,
}: {
  startingAt: number;
  round: IRouletteRound;
}) => {
  const scope = useRef<HTMLDivElement>(null);
  const timeLeftRef = useRef<HTMLParagraphElement>(null);
  const roundStateMessage = useRef<HTMLParagraphElement>(null);
  const bgElementRef = useRef<HTMLDivElement>(null);
  const tickerElementRef = useRef<HTMLDivElement>(null);

  const GOLD_POSITION = 8;
  const DURATION = 8;
  const REPLICATOR_COUNT = 15;
  const HIGHLIGHT_DURATION = 1500;
  const SPINNER_INDEXES = [
    1, 14, 2, 13, 3, 12, 4, 15, 0, 16, 11, 5, 10, 6, 9, 7, 8,
  ];

  const [TILE_SIZE, setTileSize] = useState<number>(120);

  useEffect(() => {
    const updateTileSize = () => {
      setTileSize(window.innerWidth < 768 ? 80 : 120);
    };

    updateTileSize();
    window.addEventListener("resize", updateTileSize);

    return () => {
      window.removeEventListener("resize", updateTileSize);
    };
  }, []);

  const getGoldCenterOffset = () => {
    const k = Math.floor(REPLICATOR_COUNT / 2);
    const goldIndex = k * SPINNER_INDEXES.length + GOLD_POSITION;
    return goldIndex * TILE_SIZE + TILE_SIZE / 2;
  };

  const resetToGold = () => {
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

      scope.current.style.transition = `transform 0.5s cubic-bezier(0.25, 0.5, 0.25, 1)`;
      scope.current.style.transform = `translateX(-${gold_offset}px)`;
    }
  };

  const spin = (roll: number) => {
    const resultIndex = SPINNER_INDEXES.indexOf(roll);
    const elapsedTime = (Date.now() - startingAt) / 1000;

    // console.log(elapsedTime);

    const cycles = 11;
    const distance = (17 * cycles + resultIndex) * TILE_SIZE + TILE_SIZE / 2;
    const goldOffset = getGoldCenterOffset();
    const progress = Math.min(elapsedTime / DURATION, 1);
    const initialX = -(distance * progress) - goldOffset;

    const randomOffset = (Math.random() * 0.95 - 0.45) * TILE_SIZE;

    const remainingDuration = Math.max(DURATION - elapsedTime, 0);

    if (!scope.current) return;

    scope.current.style.transition = `transform 1.5s cubic-bezier(0, 0, 0.1, 1)`;
    scope.current.style.transform = `translateX(${initialX}px)`;

    setTimeout(() => {
      if (!scope.current) return;

      scope.current.style.transition = `transform ${remainingDuration - 1.5}s cubic-bezier(0, 0, 0.2, 1)`;
      scope.current.style.transform = `translateX(${-distance + randomOffset}px)`;
    }, 350);
  };

  useEffect(() => {
    if (round && round.state === "PREPARATION") {
      resetToGold();
    }
  }, [round]);

  useEffect(() => {
    if (round.state === "SPINNING") return;
    resetToGold();
  }, [TILE_SIZE, round]);

  useEffect(() => {
    if (round && round.state === "FINISHED") {
      const resetTimer = setTimeout(() => {
        resetToGold();
      }, HIGHLIGHT_DURATION);

      return () => clearTimeout(resetTimer);
    }
  }, [round]);

  useEffect(() => {
    const shouldSpin = round && round.state === "SPINNING";
    if (shouldSpin) {
      const result = round.result!;
      spin(result);
    }
  }, [round]);

  const Replicator = () => {
    // useEffect(() => {
    //   console.log("Replicator running with:", "no props");
    // }, []);

    // Generate the tiles only once
    const spinnerTiles = useMemo(() => {
      return SPINNER_INDEXES.map((number) => (
        <SpinnerTile key={number} number={number} />
      ));
    }, []);

    return <div className="items-replicator">{spinnerTiles}</div>;
  };

  const replicators = useMemo(
    () =>
      Array.from({ length: REPLICATOR_COUNT }, (_, index) => (
        <Replicator key={index} />
      )),
    [],
  );
  const initialGoldOffset = useMemo(() => {
    const k = Math.floor(REPLICATOR_COUNT / 2);

    const goldIndex = k * SPINNER_INDEXES.length + GOLD_POSITION;

    const goldOffset = goldIndex * TILE_SIZE + TILE_SIZE / 2;

    return -goldOffset;
  }, []);

  useEffect(() => {
    const updateCountdown = () => {
      const diff = startingAt - Date.now();
      const diffInSeconds = (diff / 1000).toFixed(2);

      if (timeLeftRef.current) {
        timeLeftRef.current.textContent = diff > 0 ? `${diffInSeconds}s` : null;
      }

      if (roundStateMessage.current) {
        roundStateMessage.current.textContent = diff > 0 ? "Rolling in" : null;
      }

      // Select the div and update its boxShadow
      if (bgElementRef.current) {
        bgElementRef.current.style.backgroundColor =
          diff > 0 ? "rgba(0, 0, 0, 0.25)" : "rgba(0, 0, 0, 0)";
      }

      if (tickerElementRef.current) {
        tickerElementRef.current.style.visibility =
          diff <= 0 ? "visible" : "hidden";
      }

      if (diff > 0) {
        requestAnimationFrame(updateCountdown);
      }
    };

    updateCountdown();
  }, [startingAt]);

  return (
    <div className="relative mt-4 h-[142px] w-full overflow-hidden whitespace-nowrap max-lg:h-[90px] md:mt-9">
      <div className="flex h-[142px] items-center justify-center overflow-hidden rounded-md border border-gray-secondary bg-dark-main shadow-inner max-lg:h-[90px]">
        <div className="absolute left-0 top-0 z-10 h-full bg-roulette-gradient opacity-50" />
        <div className="absolute left-0 top-0 z-10 h-full rotate-180 bg-roulette-gradient opacity-50" />

        <div
          className={cn("z-[5] flex w-0 items-center")}
          style={{ transform: `translateX(${initialGoldOffset}px)` }}
          ref={scope}
        >
          {replicators}
        </div>
      </div>

      {/* <HeaderTimer startingAt={startingAt} /> DEPRECATED TO FLATTEN COMPONENT TREE */}

      {/* the timer */}
      <div className="absolute left-0 top-0 size-full items-center justify-center">
        <div
          className={cn(
            "relative flex size-full flex-col items-center justify-center gap-2",
          )}
        >
          <div
            ref={bgElementRef}
            className="header-timer-faded-bg absolute z-[9] flex size-full items-center bg-black/30 transition-all"
          />

          <p className="text-md z-10 -mt-2 flex items-center tabular-nums text-white [text-shadow:0px_0px_5px_rgba(0,0,0,0.8)]">
            <span ref={roundStateMessage}></span>
          </p>
          <p className="z-10 flex items-center text-2xl font-semibold tabular-nums text-white [text-shadow:0px_0px_5px_rgba(0,0,0,0.8)]">
            <span ref={timeLeftRef}></span>
          </p>
        </div>
      </div>

      <div
        ref={tickerElementRef}
        className="absolute left-1/2 top-1/2 z-[9] h-full w-[2px] -translate-x-1/2 -translate-y-1/2 rounded-[1px] bg-white-fade-to-background opacity-100 shadow-[0px_4px_13.6px_rgba(0,0,0,0.25)]"
      />
    </div>
  );
};

export { Game };
