"use client";
import { Trans } from "@lingui/react/macro";
import { useEffect, useMemo, useRef } from "react";

import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { soundManager } from "@/features/sound/sound-manager";
import type { RouletteColorsEnum, RouletteRound } from "@/features/spin/types";
import { RouletteStatesEnum } from "@/features/spin/types";
import { cn } from "@/lib/utils";
import { numberToColor } from "@/utils/number-to-color";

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
  round: RouletteRound;
  counts: Record<RouletteColorsEnum, number>;
  history: number[];
}) => {
  const scope = useRef<HTMLDivElement>(null);
  const timeLeftRef = useRef<HTMLParagraphElement>(null);
  const timerContainerRef = useRef<HTMLDivElement>(null);
  const tickerElementRef = useRef<HTMLDivElement>(null);
  const currentPositionRef = useRef<number>(0);
  const scopeContainerRef = useRef<HTMLDivElement>(null);
  const DURATION = 8;
  const REPLICATOR_COUNT = 6;
  const SPINNER_INDEXES = [
    1, 14, 2, 13, 3, 12, 4, 16, 0, 15, 11, 5, 10, 6, 9, 7, 8,
  ];

  useEffect(() => {
    if (!scope.current || round.state === RouletteStatesEnum.FINISHED) {
      return;
    }

    slowScroll();
  }, [round.state]);

  const tileSizeRef = useRef<number>(100);
  const { isMobile } = useDeviceSize();

  useEffect(() => {
    if (round.state === RouletteStatesEnum.FINISHED) {
      const winningIndex = round.result!;
      const winningColor = numberToColor(winningIndex);
      const color = winningColor.toUpperCase() as RouletteColorsEnum;

      setGlowColorClass(getGlowColor(color, round.state, isMobile));
    }
  }, [isMobile, round]);

  const slowScroll = () => {
    if (!scope.current) return;
    const slowScrollDistance = 10000;
    const slowScrollDuration = 300;

    scope.current.style.transition = "none";
    scope.current.style.transform = `translateX(${currentPositionRef.current}px)`;
    void scope.current.offsetHeight;
    scope.current.style.transition = `transform ${slowScrollDuration}s linear`;
    scope.current.style.transform = `translateX(${currentPositionRef.current - slowScrollDistance}px)`;
  };

  useEffect(() => {
    if (!scope.current) return;

    const spin = (
      roll: number,
      startingAt: number,
      rng: number,
      scope: React.RefObject<HTMLDivElement>,
    ) => {
      if (!scope.current) return;

      const resultIndex = SPINNER_INDEXES.indexOf(roll);
      const elapsedTime = (Date.now() - startingAt) / 1000;
      const remainingDuration = Math.max(DURATION - elapsedTime, 0);

      let cycles = 4;
      let distance =
        (17 * cycles + resultIndex) * tileSizeRef.current +
        tileSizeRef.current / 2;

      const realRng = Math.min(Math.max(rng - 0.5, -0.44), 0.44);
      const offset = realRng * tileSizeRef.current;

      soundManager.play(SOUND_KEYS.BATTLE_SPINNER_START);

      scope.current.style.transitionDelay = "0.5s";
      scope.current.style.transition = `transform ${remainingDuration}s cubic-bezier(0.3, 1, 0.3, 1)`;
      scope.current.style.transform = `translateX(${-distance + offset}px)`;

      cycles = 0;
      distance =
        (17 * cycles + resultIndex) * tileSizeRef.current +
        tileSizeRef.current / 2;

      currentPositionRef.current = -distance + offset;
    };

    if (
      round.state === RouletteStatesEnum.SPINNING &&
      round?.result !== undefined
    ) {
      const result = round.result!;
      setGlowColorClass(
        getGlowColor("BLACK" as RouletteColorsEnum.BLACK, "STOP", isMobile),
      );
      spin(result, startingAt, round.wobble, scope);
    } else if (round.state === RouletteStatesEnum.PREPARATION) {
      setGlowColorClass("bg-light-5");
    }
  }, [round.state, scope]);

  const Replicator = () => {
    const spinnerTiles = useMemo(() => {
      return [...SPINNER_INDEXES, ...SPINNER_INDEXES].map((number, i) => (
        <SpinnerTile key={`tile-${i}`} number={number} />
      ));
    }, []);

    return <div>{spinnerTiles}</div>;
  };

  const replicators = useMemo(
    () =>
      Array.from({ length: REPLICATOR_COUNT }, (_, index) => (
        <Replicator key={index} />
      )),
    [],
  );

  useEffect(() => {
    let lastUpdate = 0;

    const updateCountdown = (now: number) => {
      if (now - lastUpdate < 1000 / 24) {
        requestAnimationFrame(updateCountdown);
        return;
      }

      lastUpdate = now;

      const diff = startingAt - Date.now();
      const diffInSeconds = (diff / 1000).toFixed(2);

      if (timeLeftRef.current) {
        timeLeftRef.current.textContent =
          diff > 0 ? `${diffInSeconds}s` : `0.00s`;
      }

      if (tickerElementRef.current) {
        tickerElementRef.current.style.opacity = diff <= 0 ? "1.0" : "0";
      }

      if (scopeContainerRef.current) {
        scopeContainerRef.current.style.opacity = diff <= 0 ? "1.0" : "0.2";
      }

      if (timerContainerRef.current) {
        timerContainerRef.current.style.transitionDelay =
          diff <= 0 ? "0s" : "0.5s";

        timerContainerRef.current.style.opacity = diff <= 0 ? "0.0" : "1.0";
      }

      if (diff > 0) {
        requestAnimationFrame(updateCountdown);
      }
    };

    requestAnimationFrame(updateCountdown);
  }, [round.id, startingAt]);

  function setGlowColorClass(className: string) {
    const glowEl = document.getElementById("game-glow");
    if (glowEl) {
      glowEl.className = cn(
        "absolute left-1/2 z-1 h-96 w-[750px] -translate-x-1/2 blur-3xl -top-64 opacity-50 rounded-full transition-all duration-500",
        className,
      );
    }
  }

  return (
    <div className="relative flex w-full flex-col items-center gap-6 pt-4 lg:pt-8">
      <div
        id="game-glow"
        className={cn(
          "absolute left-1/2 z-1 h-96 w-[750px] -translate-x-1/2 blur-3xl -top-64  rounded-full transition-all duration-400",
          "bg-light-5",
        )}
      />

      <div className="flex w-full flex-col items-center gap-6 lg:hidden">
        <SpinHeaderButtons round={round} />
        <Last100 counts={counts} />
      </div>

      <div className="relative h-[110px] w-full whitespace-nowrap  lg:overflow-hidden">
        <div
          ref={scopeContainerRef}
          className={cn(
            "flex h-[110px] items-cente duration-300 justify-center transition-opacity lg:overflow-hidden rounded-md z-50 relative",
          )}
          style={{
            WebkitMask:
              "linear-gradient(to right, transparent 0%, black 100px, black calc(100% - 100px), transparent 100%)",
            mask: "linear-gradient(to right, transparent 0%, black 100px, black calc(100% - 100px), transparent 100%)",
          }}
        >
          <div
            className={cn("z-[5] flex min-w-fit items-center mt-1")}
            ref={scope}
          >
            {replicators}
          </div>
        </div>

        {/* the timer */}
        <div className="absolute inset-0 z-50 flex items-center justify-center">
          <div
            ref={timerContainerRef}
            className={
              "relative flex size-full flex-col items-center justify-center gap-0 transition-opacity duration-300"
            }
          >
            <p className="z-50 -mt-2 flex items-center justify-center text-xs font-semibold text-light-2">
              <span>
                <Trans id="spin.timer">ROLLING IN</Trans>
              </span>
            </p>
            <p className="z-50 flex items-center justify-center text-2xl font-bold tabular-nums text-white">
              <span ref={timeLeftRef}></span>
            </p>
          </div>
        </div>

        <div
          ref={tickerElementRef}
          className="absolute left-1/2 top-1/2 z-50 mb-2 h-full w-[2px] -translate-x-1/2 -translate-y-1/2 bg-white transition-opacity duration-300"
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

