import { useCallback, useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import AnimatedNumber from "@/components/animated-number";
import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { useAppStore } from "@/features/app/store";
import { soundManager } from "@/features/sound/sound-manager";
import type {
  RollType,
  UpgraderGameInfo,
  UpgraderResultType,
} from "@/features/upgrader/types";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";

const UpgraderWheel = ({
  odds,
  rollType,
  gameInfo,
  resultType,
  skinValue,
  resetUpgraderWheel,
  onSpinEnd,
}: {
  odds: number;
  rollType: RollType;
  gameInfo: UpgraderGameInfo;
  resultType: UpgraderResultType;
  skinValue?: number | null;
  resetUpgraderWheel: () => void;
  onSpinEnd?: () => void;
}) => {
  const { serverInfo } = useAppStore(
    useShallow((state) => ({
      serverInfo: state.serverInfo,
    })),
  );
  const [oddsShown, setOddsShown] = useState(0);
  const [currentRotation, setCurrentRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [lastAngle, setLastAngle] = useState(0);
  const wheelRef = useRef<SVGSVGElement>(null);
  const isRolling = gameInfo.rolling;
  const isWinning = gameInfo.winningGame;
  const spinDuration = gameInfo.fastAnimation
    ? serverInfo?.upgraderTimings.FAST_SPIN
    : serverInfo?.upgraderTimings.NORMAL_SPIN;

  const getAngleFromCenter = useCallback((clientX: number, clientY: number) => {
    const rect = wheelRef.current?.getBoundingClientRect();
    if (!rect) return 0;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = clientX - centerX;
    const deltaY = clientY - centerY;

    return Math.atan2(deltaY, deltaX) * (180 / Math.PI);
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (isRolling) return;

      e.preventDefault();
      setIsDragging(true);
      setLastAngle(getAngleFromCenter(e.clientX, e.clientY));

      if (wheelRef.current) {
        wheelRef.current.setPointerCapture(e.pointerId);
      }
    },
    [isRolling, getAngleFromCenter],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging || isRolling) return;
      if (resultType !== "selected") {
        setCurrentRotation(0);
        resetUpgraderWheel();
      }
      e.preventDefault();
      const newAngle = getAngleFromCenter(e.clientX, e.clientY);
      const deltaAngle = newAngle - lastAngle;
      const newRotation = currentRotation + deltaAngle;

      setCurrentRotation(newRotation);
      setLastAngle(newAngle);

      if (wheelRef.current) {
        wheelRef.current.style.transition = "none";
        wheelRef.current.style.transform = `rotate(${newRotation}deg)`;
      }
    },
    [
      isDragging,
      isRolling,
      lastAngle,
      currentRotation,
      getAngleFromCenter,
      resetUpgraderWheel,
      resultType,
    ],
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging) return;

      setIsDragging(false);

      if (wheelRef.current) {
        wheelRef.current.releasePointerCapture(e.pointerId);
      }
    },
    [isDragging],
  );

  useEffect(() => {
    const newOdds = odds * 100;
    const clampedOdds = Math.max(0, Math.min(100, newOdds));
    setOddsShown(clampedOdds);
  }, [odds]);

  useEffect(() => {
    if (wheelRef.current) {
      const wheel = wheelRef.current;

      if (isRolling) {
        let angle = 0;
        wheel.style.transition = "none";
        wheel.style.transform = `rotate(${currentRotation}deg)`;
        if (gameInfo.rolled === null) return;

        const rolled = gameInfo.rolled / 100000;
        let effectiveRolled = rolled;
        // AI GEN - PROLLY BETTER THAN MY OLD CODE
        if (rollType === "OVER") {
          const oddsVal = oddsShown / 100;
          effectiveRolled = rolled - (1 - oddsVal);
        }

        const segmentAngle = 360 * effectiveRolled;
        angle = 360 - segmentAngle;

        soundManager.play(SOUND_KEYS.UPGRADER_SPIN);

        angle += 360 * 5; // Spin the wheel multiple times for effect
        setTimeout(() => {
          const handleTransitionEnd = (event: TransitionEvent) => {
            if (event.propertyName === "transform" && event.target === wheel) {
              if (onSpinEnd) onSpinEnd();
            }
          };
          wheel.addEventListener("transitionend", handleTransitionEnd, {
            once: true,
          });
          wheel.style.transform = `rotate(${angle}deg)`;
          wheel.style.transition = `transform ${spinDuration}ms cubic-bezier(0.12, 0.8, 0.38, 1)`;
        }, 50);
      }
    }
  }, [
    isRolling,
    isWinning,
    oddsShown,
    rollType,
    spinDuration,
    currentRotation,
    onSpinEnd,
    gameInfo.rolled,
  ]);

  useEffect(() => {
    if (wheelRef.current) {
      // Reset the wheel if odds or rollType changed
      const wheel = wheelRef.current;
      wheel.style.transition = "none";
      setCurrentRotation(0);
    }
  }, [oddsShown, rollType]);

  return (
    <div className="bg-dark-2 flex justify-center rounded-t-2xl p-6 2xl:order-none 2xl:rounded-t-none 2xl:border-0 2xl:p-0">
      <div className="relative aspect-square w-full max-w-96 2xl:size-72">
        <div className="mx-auto aspect-square 2xl:absolute 2xl:left-1/2 2xl:top-1/2 2xl:size-[130%] 2xl:-translate-x-1/2 2xl:-translate-y-1/2">
          <div
            className={cn(
              "size-full rounded-full bg-chat-background p-0",
              isRolling
                ? "cursor-not-allowed"
                : isDragging
                  ? "cursor-grabbing"
                  : "cursor-grab",
            )}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
          >
            {/* Pointer indicator */}
            <div className="pointer-events-none absolute inset-0 z-10 rounded-full"></div>

            {/* Outer ring with progress circle */}
            <div className="relative size-full rounded-full bg-dark-1 p-4 overflow-visible">
              <svg
                viewBox="0 0 120 120"
                className={cn(
                  "absolute left-0 top-0 size-full transition-transform duration-1000 ease-out overflow-visible",
                )}
                style={{
                  rotate: `-90deg`,
                  touchAction: "none",
                  userSelect: "none",
                }}
                ref={wheelRef}
              >
                <defs>
                  <linearGradient
                    id="gradient-selected"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#fff" />
                    <stop offset="50%" stopColor="#607c8e" />
                    <stop offset="100%" stopColor="#7a98ab" />
                  </linearGradient>
                  <linearGradient
                    id="gradient-success"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="50%" stopColor="#26FF80" />
                    <stop offset="100%" stopColor="#00FF6A" />
                  </linearGradient>
                  <linearGradient
                    id="gradient-fail"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#dc2626" />
                    <stop offset="50%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#f87171" />
                  </linearGradient>
                  <linearGradient
                    id="gradient-empty"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#4a6270" />
                    <stop offset="50%" stopColor="#607c8e" />
                    <stop offset="100%" stopColor="#7a98ab" />
                  </linearGradient>

                  <filter
                    id="glow-selected"
                    x="-50%"
                    y="-50%"
                    width="200%"
                    height="200%"
                  >
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feComponentTransfer in="coloredBlur" result="fadedBlur">
                      <feFuncA type="linear" slope="0.65" />
                    </feComponentTransfer>
                    <feMerge>
                      <feMergeNode in="fadedBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter
                    id="glow-success"
                    x="-50%"
                    y="-50%"
                    width="200%"
                    height="200%"
                  >
                    <feFlood floodColor="#10b981" floodOpacity="0.52" />
                    <feComposite in2="SourceAlpha" operator="in" />
                    <feGaussianBlur stdDeviation="4" />
                    <feMerge>
                      <feMergeNode />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter
                    id="glow-fail"
                    x="-50%"
                    y="-50%"
                    width="200%"
                    height="200%"
                  >
                    <feFlood floodColor="#dc2626" floodOpacity="0.52" />
                    <feComposite in2="SourceAlpha" operator="in" />
                    <feGaussianBlur stdDeviation="4" />
                    <feMerge>
                      <feMergeNode />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter
                    id="glow-empty"
                    x="-50%"
                    y="-50%"
                    width="200%"
                    height="200%"
                  >
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feComponentTransfer in="coloredBlur" result="fadedBlur">
                      <feFuncA type="linear" slope="0.65" />
                    </feComponentTransfer>
                    <feMerge>
                      <feMergeNode in="fadedBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <circle
                  id="percent-bar"
                  className={cn(
                    "percent transition-all duration-300 opacity-0",
                    resultType === "selected" && "opacity-100",
                    resultType === "success" && "opacity-100",
                    resultType === "fail" && "opacity-100",
                    resultType === "empty" && "opacity-100",
                  )}
                  stroke={
                    resultType === "selected"
                      ? "url(#gradient-selected)"
                      : resultType === "success"
                        ? "url(#gradient-success)"
                        : resultType === "fail"
                          ? "url(#gradient-fail)"
                          : resultType === "empty"
                            ? "url(#gradient-empty)"
                            : "transparent"
                  }
                  filter={
                    resultType === "selected"
                      ? "url(#glow-selected)"
                      : resultType === "success"
                        ? "url(#glow-success)"
                        : resultType === "fail"
                          ? "url(#glow-fail)"
                          : resultType === "empty"
                            ? "url(#glow-empty)"
                            : "none"
                  }
                  cx="60"
                  cy="60"
                  r="57"
                  fill="none"
                  strokeWidth="7"
                  strokeLinecap="butt"
                  pathLength="100"
                  strokeDasharray="100"
                  strokeDashoffset={100 - oddsShown}
                  style={{
                    transition: "stroke-dashoffset 0.5s ease-in-out",
                  }}
                />
              </svg>

              {/* Inner wheel container */}
              <div className="relative size-full rounded-full bg-chat-background p-1.5">
                {/* Wheel pointer */}
                <div className="absolute left-0 top-0 size-full">
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1.5 scale-105 rounded-t-full border-x-[14px] border-b-[24px] rounded-lg border-x-transparent border-b-black blur-sm"></div>
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1.5 rounded-t-full border-x-[14px] border-b-[24px] border-x-transparent rounded-xl border-b-white"></div>
                </div>

                {/* Spinning wheel */}
                <div className="relative size-full rounded-full bg-dark-1 p-0.5">
                  <div className="absolute inset-px overflow-hidden rounded-full bg-dark-3">
                    <div
                      className="!h-full !w-full rounded-full"
                      style={{
                        position: "relative",
                        width: "400px",
                        height: "400px",
                        perspective: "calc(300px)",
                        overflow: "hidden",
                      }}
                    >
                      {/* 3D effect overlay */}
                      <div className="absolute z-10 size-full bg-[#0E1212] flex items-center justify-center">
                        <div
                          className={cn(
                            "size-24 blur-3xl",
                            resultType === "success" &&
                              "bg-[#00FF90] opacity-30",
                            resultType === "fail" && "bg-red-500 opacity-30",
                            resultType === "selected" &&
                              "bg-[#607c8e] opacity-70",
                            resultType === "empty" && "bg-[#607c8e] opacity-70",
                          )}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Glow effect */}
                  <div
                    className={cn(
                      "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-2/3 bg-gradient-radial rounded-full blur-2xl transition-all from-blue-500/30",
                      resultType === "success" && "from-green-5/30",
                      resultType === "fail" && "from-red-500/30",
                    )}
                  ></div>

                  {/* Center content */}
                  <div className="relative flex size-full translate-y-3 select-none flex-col items-center justify-center gap-4 rounded-full p-4 text-center">
                    <p
                      className={cn(
                        "font-medium text-xs uppercase transition-all duration-300",
                        resultType === "selected" && "text-light-2",
                        resultType === "success" && "text-green-5",
                        resultType === "fail" && "text-red-2",
                        resultType === "empty" && "text-light-2",
                      )}
                    >
                      {(resultType === "selected" || resultType === "empty") &&
                        "Upgrade Chance"}
                      {resultType === "success" && "Upgrade Successful"}
                      {resultType === "fail" && "Upgrade Failed"}
                    </p>

                    <div className="transition-all">
                      <AnimatedNumber
                        value={oddsShown}
                        className={cn(
                          "text-4xl font-bold text-light-1 2xl:text-5xl",
                          resultType === "success" && "text-green-5",
                          resultType === "fail" && "text-red-2",
                        )}
                        formatter={(value) => {
                          if (isNaN(value)) return "0.00%";
                          const rounded = Math.round(value);
                          const diff = Math.abs(value - rounded);
                          // Round to nearest integer if within 0.04
                          if (diff <= 0.04) {
                            return rounded + "%";
                          }
                          return value.toFixed(2) + "%";
                        }}
                        duration={500}
                      />
                    </div>

                    <p className="text-light-2 text-sm font-bold">
                      {rollType === "OVER"
                        ? `${oddsShown.toFixed(4)} - 100.0000`
                        : `0.0000 - ${oddsShown.toFixed(4)}`}
                    </p>

                    {/* {skinValue !== null && skinValue !== undefined && (
                      <div
                        className={cn(
                          "transition-all flex items-center gap-1.5 font-bold",
                          resultType === "success"
                            ? "opacity-100 text-green-5"
                            : "opacity-0",
                        )}
                      >
                        <Coin className="size-3.5" />
                        <span>{commafy(skinValue)}</span>
                      </div>
                    )} */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpgraderWheel;
