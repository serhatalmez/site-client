"use client";
import { useEffect, useMemo, useRef, useState } from "react";

import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { cn } from "@/lib/utils";
import { numberToColor } from "@/utils/number-to-color";

import type { ERouletteColors, IRouletteRound } from "../constants/types";
import { HistorySection } from "./header/header";
import SpinHeaderButtons from "./header/header-buttons";
import Last100 from "./header/last-100";
import { getGlowColor } from "./helpers/bet-container-utils";
import SpinnerTile from "./spinner-tile";

const Game = ({
  round,
  startingAt,
  counts,
  history,
}: {
  startingAt: number;
  round: IRouletteRound;
  counts: Record<ERouletteColors, number>;
  history: number[];
}) => {
  const scope = useRef<HTMLDivElement>(null);
  const timeLeftRef = useRef<HTMLParagraphElement>(null);
  const roundStateMessage = useRef<HTMLParagraphElement>(null);
  const bgElementRef = useRef<HTMLDivElement>(null);
  const tickerElementRef = useRef<HTMLDivElement>(null);

  const GOLD_POSITION = 8;
  const DURATION = 8;
  const REPLICATOR_COUNT = 15;
  const HIGHLIGHT_DURATION = 3000;
  const SPINNER_INDEXES = [
    1, 14, 2, 13, 3, 12, 4, 15, 0, 16, 11, 5, 10, 6, 9, 7, 8,
  ];

  const [TILE_SIZE, setTileSize] = useState<number>(100);
  const [glowColor, setGlowColor] = useState<string>("bg-light-4");
  const { isMobile } = useDeviceSize();

  useEffect(() => {
    const updateTileSize = () => {
      setTileSize(window.innerWidth < 768 ? 100 : 100);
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
    setGlowColor("bg-light-4");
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

  const spin = (roll: number, startingAt: number) => {
    const resultIndex = SPINNER_INDEXES.indexOf(roll);
    const elapsedTime = (Date.now() - startingAt) / 1000;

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

  // useEffect(() => {
  //   if (round.state === "SPINNING") return;
  //   // resetToGold();
  // }, [TILE_SIZE, round]);

  useEffect(() => {
    if (round && round.state === "FINISHED") {
      // find the winning color
      const winningIndex = round.result!;
      const winningColor = numberToColor(winningIndex);
      const color = winningColor.toUpperCase() as ERouletteColors;
      setGlowColor(getGlowColor(color, round.state, isMobile));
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
      setGlowColor(
        getGlowColor("BLACK" as ERouletteColors.BLACK, "STOP", isMobile),
      );
      spin(result, startingAt);
    }
  }, [round, startingAt]);

  const Replicator = () => {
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
      // if (bgElementRef.current) {
      //   bgElementRef.current.style.backgroundColor =
      //     diff > 0 ? "rgba(0, 0, 0, 0.25)" : "rgba(0, 0, 0, 0)";
      // }

      if (tickerElementRef.current) {
        tickerElementRef.current.style.opacity = diff <= 0 ? "1.0" : "0.2";
      }

      if (diff > 0) {
        requestAnimationFrame(updateCountdown);
      }
    };

    updateCountdown();
  }, [startingAt, round]);

  return (
    <div className="relative flex w-full flex-col items-center gap-6">
      <div
        className={cn(
          "absolute left-1/2 z-40 h-96 w-[750px] -translate-x-1/2 blur-3xl -top-64 opacity-50 rounded-full transition-all duration-500",
          glowColor,
        )}
      />
      <div className="flex w-full flex-col items-center gap-6 lg:hidden">
        <SpinHeaderButtons round={round} />
        <Last100 counts={counts} />
      </div>
      <div className="relative h-[110px] w-full overflow-hidden whitespace-nowrap">
        <div className="absolute left-0 top-0 z-30 size-full bg-spin-overlay"></div>
        <div
          className={cn(
            "flex h-[110px] items-center justify-center overflow-hidden rounded-md z-50",
            round.state === "PREPARATION" && "opacity-20",
          )}
        >
          <div className="absolute left-0 top-0 z-10 h-full bg-roulette-gradient opacity-50" />
          <div className="absolute right-0 top-0 z-10 h-full rotate-180 bg-roulette-gradient opacity-50" />

          <div
            className={cn("z-[5] flex w-0 items-center mt-1")}
            style={{ transform: `translateX(${initialGoldOffset}px)` }}
            ref={scope}
          >
            {replicators}
          </div>
        </div>

        {/* the timer */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={cn(
              "relative flex size-full flex-col items-center justify-center gap-0",
            )}
          >
            <div
              ref={bgElementRef}
              className="header-timer-faded-bg absolute z-[9] flex size-full items-center justify-center bg-transparent transition-all"
            />

            <p className="text-md z-10 -mt-2 flex items-center justify-center font-semibold text-white/50">
              <span ref={roundStateMessage}></span>
            </p>
            <p className="z-10 flex items-center justify-center text-2xl font-bold text-white">
              <span ref={timeLeftRef}></span>
            </p>
          </div>
        </div>

        <div
          ref={tickerElementRef}
          className="absolute left-1/2 top-1/2 z-20 mb-2 h-full w-[2px] -translate-x-1/2 -translate-y-1/2 bg-white"
        />
      </div>
      <div className="flex w-full flex-col items-center lg:hidden">
        <div className="flex w-full items-center justify-between">
          <HistorySection history={history} isMobile={isMobile} />
        </div>
      </div>
    </div>
  );
};

export { Game };
