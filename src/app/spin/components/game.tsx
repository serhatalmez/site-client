"use client";
import { useEffect, useMemo, useRef, useState } from "react";

import { SOUND_KEYS } from "@/constants/sounds";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import type { IServerInfo } from "@/features/site/types";
import { soundManager } from "@/features/sound/sound-manager";
import { cn } from "@/lib/utils";
import { colorToConfetti, numberToColor } from "@/utils/number-to-color";

import {
  type ERouletteColors,
  ERouletteStates,
  type IRouletteRound,
} from "../constants/types";
import Confetti from "./confetti";
import { HistorySection } from "./header/header";
import SpinHeaderButtons from "./header/header-buttons";
import Last100 from "./header/last-100";
import { getGlowColor } from "./helpers/bet-container-utils";
import SpinnerTile from "./spinner-tile";

interface ConfettiRef {
  trigger: (options: { color: string }) => void;
}

const Game = ({
  round,
  roundId,
  currentRoundState,
  startingAt,
  counts,
  history,
  serverInfo,
}: {
  startingAt: number;
  round: IRouletteRound;
  counts: Record<ERouletteColors, number>;
  history: number[];
  roundId: number | null;
  currentRoundState: ERouletteStates | null;
  serverInfo: IServerInfo;
}) => {
  const scope = useRef<HTMLDivElement>(null);
  const timeLeftRef = useRef<HTMLParagraphElement>(null);
  const roundStateMessage = useRef<HTMLParagraphElement>(null);
  const bgElementRef = useRef<HTMLDivElement>(null);
  const tickerElementRef = useRef<HTMLDivElement>(null);
  const scopeContainerRef = useRef<HTMLDivElement>(null);
  const GOLD_POSITION = 8;
  const DURATION = 8;
  const REPLICATOR_COUNT = 6;
  const SPINNER_INDEXES = [
    1, 14, 2, 13, 3, 12, 4, 15, 0, 16, 11, 5, 10, 6, 9, 7, 8,
  ];

  const lastRoundIdRef = useRef<number | null>(null);

  const [currentRound, setCurrentRound] = useState<number | null>(null);

  const goldOffsetRef = useRef<number | null>(null);

  const [isInitialized, setIsInitialized] = useState(false);

  const confettiRef = useRef<ConfettiRef>(null);

  useEffect(() => {
    if (!scope.current || currentRoundState === null) {
      return;
    }

    if (isInitialized) return;

    goldOffsetRef.current = getInitialGoldOffset();
    lastRoundIdRef.current = roundId;

    slowScroll(0);

    setIsInitialized(true);
  }, [currentRoundState]);

  useEffect(() => {
    if (lastRoundIdRef.current !== roundId) {
      setCurrentRound(roundId);

      lastRoundIdRef.current = roundId;
    }
  }, [roundId]);

  const tileSizeRef = useRef<number>(100);
  const { isMobile } = useDeviceSize();

  useEffect(() => {
    if (currentRoundState === ERouletteStates.FINISHED) {
      const winningIndex = round.result!;
      const winningColor = numberToColor(winningIndex);
      const color = winningColor.toUpperCase() as ERouletteColors;
      setGlowColorClass(getGlowColor(color, currentRoundState, isMobile));

      const confettiColor = colorToConfetti(color);

      setTimeout(() => {
        confettiRef.current?.trigger({ color: confettiColor });
      }, 200);
    }
  }, [round]);

  const slowScroll = (startFrom: number = 0) => {
    if (isIdleScrollingRef.current || !scope.current) return;
    isIdleScrollingRef.current = true;

    const slowScrollDistance = 10000;
    const slowScrollDuration = 300;

    scope.current.style.transition = "none";
    scope.current.style.transform = `translateX(${startFrom}px)`;
    void scope.current.offsetHeight;
    scope.current.style.transition = `transform ${slowScrollDuration}s linear`;
    scope.current.style.transform = `translateX(${startFrom - slowScrollDistance}px)`;
  };

  const isIdleScrollingRef = useRef(false);

  useEffect(() => {
    if (!scope.current || !isInitialized) return;

    isIdleScrollingRef.current = false;

    const spin = (
      roll: number,
      startingAt: number,
      rng: number,
      scope: React.RefObject<HTMLDivElement>,
    ) => {
      if (!scope.current) return;
      isIdleScrollingRef.current = false;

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

      scope.current.style.transition = `transform ${remainingDuration}s cubic-bezier(0.2, 1, 0.2, 1)`;
      scope.current.style.transform = `translateX(${-distance + offset}px)`;

      cycles = 0;
      distance =
        (17 * cycles + resultIndex) * tileSizeRef.current +
        tileSizeRef.current / 2;

      setTimeout(
        () => {
          if (!scope.current) return;

          scope.current.style.transition = "transform 1s ease";
          scope.current.style.transform = `translateX(${-distance + offset}px)`;
          void scope.current.offsetHeight;

          slowScroll(-distance + offset);
        },
        remainingDuration * 1000 + 3000,
      );
    };

    if (
      currentRoundState === ERouletteStates.SPINNING &&
      round?.result !== undefined
    ) {
      const result = round.result!;
      setGlowColorClass(
        getGlowColor("BLACK" as ERouletteColors.BLACK, "STOP", isMobile),
      );
      spin(result, startingAt, round.wobble, scope);
    } else if (currentRoundState === ERouletteStates.PREPARATION) {
      setGlowColorClass("bg-light-4");
    }
  }, [currentRoundState, scope]);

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
  function getInitialGoldOffset() {
    const k = Math.floor(REPLICATOR_COUNT / 2);

    const goldIndex = k * SPINNER_INDEXES.length + GOLD_POSITION;

    const goldOffset =
      goldIndex * tileSizeRef.current + tileSizeRef.current / 2;

    return -goldOffset;
  }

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
        timeLeftRef.current.textContent = diff > 0 ? `${diffInSeconds}s` : null;
      }

      if (roundStateMessage.current) {
        roundStateMessage.current.textContent = diff > 0 ? "ROLLING IN" : null;
      }

      if (tickerElementRef.current) {
        tickerElementRef.current.style.opacity = diff <= 0 ? "1.0" : "0.2";
      }

      if (scopeContainerRef.current) {
        scopeContainerRef.current.style.opacity = diff <= 0 ? "1.0" : "0.2";
      }

      if (diff > 0) {
        requestAnimationFrame(updateCountdown);
      }
    };

    requestAnimationFrame(updateCountdown);
  }, [currentRound]);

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
    <div className="relative flex w-full flex-col items-center gap-6">
      <div
        id="game-glow"
        className={cn(
          "absolute left-1/2 z-1 h-96 w-[750px] -translate-x-1/2 blur-3xl -top-64 opacity-50 rounded-full transition-all duration-400",
          "bg-light-4",
        )}
      />
      <div className="flex w-full flex-col items-center gap-6 lg:hidden">
        <SpinHeaderButtons round={round} />
        <Last100 counts={counts} />
      </div>

      <div className="relative h-[110px] w-full whitespace-nowrap lg:overflow-hidden">
        <div
          ref={scopeContainerRef}
          className={cn(
            "flex h-[110px] items-center justify-center lg:overflow-hidden rounded-md z-50",
          )}
        >
          <div
            className={cn("z-[5] flex min-w-fit items-center mt-1")}
            ref={scope}
          >
            {replicators}
          </div>
        </div>
        {/* layered left fade */}
        <div className="pointer-events-none absolute left-0 top-0 z-[9998] -mx-[28px] h-full w-[180px] bg-gradient-to-r from-[#13141b]/100 to-transparent opacity-0 transition-opacity duration-300 md:opacity-75 lg:-mx-0 lg:opacity-100" />
        <div className="pointer-events-none absolute left-0 top-0 z-[9998] -mx-[28px] h-full w-[50px] bg-gradient-to-r from-[#13141b]/100 to-transparent opacity-0 transition-opacity duration-300 md:opacity-75 lg:-mx-0 lg:opacity-100" />

        {/* layered right fade */}
        <div className="pointer-events-none absolute right-0 top-0 z-[9998] -mx-[28px] h-full w-[180px] bg-gradient-to-l from-[#13141b]/100 to-transparent opacity-0 transition-opacity duration-300 md:opacity-75 lg:-mx-0 lg:opacity-100" />
        <div className="pointer-events-none absolute right-0 top-0 z-[9998] -mx-[28px] h-full w-[50px] bg-gradient-to-l from-[#13141b]/100 to-transparent opacity-0 transition-opacity duration-300 md:opacity-75 lg:-mx-0 lg:opacity-100" />

        {/* the timer */}
        <div className="absolute inset-0 z-50 flex items-center justify-center">
          <div
            className={cn(
              "relative flex size-full flex-col items-center justify-center gap-0",
            )}
          >
            <div
              ref={bgElementRef}
              className="header-timer-faded-bg absolute flex size-full items-center justify-center bg-transparent transition-all"
            />

            <div className="z-50 -mt-2 flex items-center justify-center text-xs font-semibold text-white/50">
              <div ref={roundStateMessage}></div>
            </div>
            <div className="z-50 flex items-center justify-center text-2xl font-bold tabular-nums text-white">
              <div ref={timeLeftRef}></div>
            </div>
          </div>
        </div>

        <div
          ref={tickerElementRef}
          id="csg-spin-spinner-center-marker"
          className="absolute left-1/2 top-1/2 z-20 mb-2 h-full w-[2px] -translate-x-1/2 -translate-y-1/2 bg-white"
        />

        <div className="absolute left-1/2 top-1/2 z-20 mb-2 h-full w-[2px] -translate-x-1/2 -translate-y-1/2 bg-white">
          <Confetti ref={confettiRef} />
        </div>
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
