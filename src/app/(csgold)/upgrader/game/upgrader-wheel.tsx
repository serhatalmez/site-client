import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import AnimatedNumber from "@/components/animated-number";
import { SOUND_KEYS } from "@/constants/sounds";
import { useAppStore } from "@/features/app/store";
import { soundManager } from "@/features/sound/sound-manager";
import { WheelColorset } from "@/features/upgrader/constants";
import type {
  RollType,
  UpgraderGameInfo,
  UpgraderResultType,
} from "@/features/upgrader/types";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";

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
  const wheelRef = useRef<HTMLDivElement>(null);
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
    [isDragging, isRolling, lastAngle, currentRotation, getAngleFromCenter],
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
    setOddsShown(odds * 100);
    if (oddsShown < 0) {
      setOddsShown(0);
    } else if (oddsShown > 100) {
      setOddsShown(100);
    }
  }, [odds]);

  useEffect(() => {
    if (wheelRef.current) {
      const wheel = wheelRef.current;

      if (isRolling) {
        let angle = 0;
        wheel.style.transition = "none";
        wheel.style.transform = `rotate(${currentRotation}deg)`;
        const maxWinningAngleForOver = 360 * (oddsShown / 100); // Calculate the winning angle based on odds
        if (rollType === "OVER") {
          if (isWinning) {
            angle = 360 - Math.random() * maxWinningAngleForOver;
          } else {
            angle = 360 + Math.random() * (360 - maxWinningAngleForOver);
          }
        } else {
          if (isWinning) {
            angle = Math.random() * maxWinningAngleForOver;
          } else {
            angle = 360 - Math.random() * (360 - maxWinningAngleForOver);
          }
        }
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
  ]);

  useEffect(() => {
    if (wheelRef.current) {
      // Reset the wheel if odds or rollType changed
      const wheel = wheelRef.current;
      wheel.style.transition = "none";
      wheel.style.transform = "rotate(0deg)";
    }
  }, [oddsShown, rollType]);

  return (
    <div className="relative z-40 flex size-[309px] min-h-[309px] min-w-[309px] items-center justify-center rounded-full max-md:-mt-6">
      <Image
        src="/assets/upgrader/upgrader_wheel.png"
        alt="Upgrader Wheel"
        className="pointer-events-none absolute size-full rounded-full object-cover"
        draggable={false}
        quality={100}
        priority
        fill
      />
      <div
        className="absolute left-1/2 top-1/2 flex size-[150px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-dark-3"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, #262B3F 0%, #15171F 100%)",
          boxShadow: "inset 0px 2px 0px rgba(255, 255, 255, 0.05)",
        }}
      >
        {/* <div className=" "></div> */}
        <AnimatedNumber
          value={oddsShown}
          className={cn(
            "text-center text-2xl font-bold text-light-2",
            resultType === "selected" && "text-light-1",
            resultType === "success" && "text-green-1",
            resultType === "fail" && "text-red-2",
          )}
          formatter={(value) =>
            isNaN(value) ? "0.00" : value.toFixed(2) + "%"
          }
          duration={500}
        />
        {skinValue !== null && skinValue !== undefined && (
          <div className="absolute mt-16 flex items-center justify-center gap-1">
            <Coin className="size-3 text-light-2" />
            <div
              className={cn(
                "text-xs font-bold text-green-1",
                resultType === "fail" && "text-light-4",
              )}
            >
              <AnimatedNumber value={skinValue} className="text-xs font-bold" />
            </div>
          </div>
        )}
      </div>
      <div className="absolute left-1/2 top-0 z-50 h-20 w-0.5 -translate-x-1/2 bg-white" />
      <div
        className={`absolute inset-0 flex items-center justify-center ${
          isRolling
            ? "cursor-not-allowed"
            : isDragging
              ? "cursor-grabbing"
              : "cursor-grab"
        }`}
        ref={wheelRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        style={{
          touchAction: "none", // Prevent scrolling on touch devices
          userSelect: "none", // Prevent text selection
        }}
      >
        <div className="absolute rounded-full">
          <svg
            width="284"
            height="284"
            viewBox="0 0 284 284"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M278 142C278 159.86 274.482 177.545 267.648 194.045C260.813 210.545 250.795 225.538 238.167 238.167C225.538 250.795 210.545 260.813 194.045 267.648C177.545 274.482 159.86 278 142 278C124.14 278 106.455 274.482 89.955 267.648C73.4548 260.813 58.4622 250.795 45.8335 238.167C33.2047 225.538 23.187 210.545 16.3524 194.045C9.51774 177.545 6 159.86 6 142C6 124.14 9.51775 106.455 16.3524 89.955C23.187 73.4548 33.2047 58.4622 45.8335 45.8335C58.4623 33.2047 73.4548 23.187 89.9551 16.3524C106.455 9.51774 124.14 6 142 6C159.86 6 177.545 9.51775 194.045 16.3524C210.545 23.187 225.538 33.2047 238.167 45.8335C250.795 58.4623 260.813 73.4548 267.648 89.9551C274.482 106.455 278 124.14 278 142L278 142Z"
              stroke="#13141B"
              strokeWidth="12"
            />
          </svg>
        </div>
        <div className="absolute rounded-full">
          <svg
            width="284"
            height="284"
            viewBox="0 0 284 284"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M278 142C278 159.86 274.482 177.545 267.648 194.045C260.813 210.545 250.795 225.538 238.167 238.167C225.538 250.795 210.545 260.813 194.045 267.648C177.545 274.482 159.86 278 142 278C124.14 278 106.455 274.482 89.955 267.648C73.4548 260.813 58.4622 250.795 45.8335 238.167C33.2047 225.538 23.187 210.545 16.3524 194.045C9.51774 177.545 6 159.86 6 142C6 124.14 9.51775 106.455 16.3524 89.955C23.187 73.4548 33.2047 58.4622 45.8335 45.8335C58.4623 33.2047 73.4548 23.187 89.9551 16.3524C106.455 9.51774 124.14 6 142 6C159.86 6 177.545 9.51775 194.045 16.3524C210.545 23.187 225.538 33.2047 238.167 45.8335C250.795 58.4623 260.813 73.4548 267.648 89.9551C274.482 106.455 278 124.14 278 142L278 142Z"
              stroke={WheelColorset[resultType][1]}
              strokeWidth="12"
              strokeDasharray="854"
              strokeDashoffset={854 - (854 * oddsShown) / 100}
              style={{
                transition: "stroke-dashoffset 0.5s ease-in-out",
                transform:
                  rollType === "UNDER"
                    ? "rotate(90deg) scale(-1, 1)"
                    : "rotate(-90deg)",
                transformOrigin: "center",
              }}
            />
          </svg>
        </div>
        <div className="absolute rounded-full">
          <svg
            width="252"
            height="252"
            viewBox="0 0 252 252"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M250 126C250 142.284 246.793 158.408 240.561 173.453C234.329 188.497 225.196 202.167 213.681 213.681C202.167 225.196 188.497 234.329 173.453 240.561C158.408 246.793 142.284 250 126 250C109.716 250 93.5916 246.793 78.5472 240.561C63.5029 234.329 49.8332 225.196 38.3188 213.681C26.8043 202.167 17.6705 188.497 11.4389 173.453C5.20735 158.408 2 142.284 2 126C2 109.716 5.20736 93.5916 11.4389 78.5472C17.6705 63.5029 26.8043 49.8332 38.3188 38.3187C49.8332 26.8043 63.5029 17.6705 78.5473 11.4389C93.5916 5.20735 109.716 2 126 2C142.284 2 158.408 5.20736 173.453 11.4389C188.497 17.6705 202.167 26.8043 213.681 38.3188C225.196 49.8332 234.329 63.5029 240.561 78.5473C246.793 93.5916 250 109.716 250 126L250 126Z"
              stroke={WheelColorset[resultType][2]}
              strokeWidth="2"
              strokeDasharray="780"
              strokeDashoffset={780 - (780 * oddsShown) / 100}
              style={{
                transition: "stroke-dashoffset 0.5s ease-in-out",
                transform:
                  rollType === "UNDER"
                    ? "rotate(90deg) scale(-1, 1)"
                    : "rotate(-90deg)",
                transformOrigin: "center",
              }}
            />
          </svg>
        </div>
        <div className="absolute rounded-full">
          <svg
            width="169"
            height="169"
            viewBox="0 0 169 169"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M166.5 84.5C166.5 95.2684 164.379 105.931 160.258 115.88C156.137 125.829 150.097 134.868 142.483 142.483C134.868 150.097 125.829 156.137 115.88 160.258C105.931 164.379 95.2684 166.5 84.5 166.5C73.7316 166.5 63.0687 164.379 53.12 160.258C43.1713 156.137 34.1316 150.097 26.5172 142.483C18.9028 134.868 12.8628 125.829 8.74188 115.88C4.62099 105.931 2.5 95.2684 2.5 84.5C2.5 73.7316 4.62099 63.0686 8.74188 53.12C12.8628 43.1713 18.9028 34.1316 26.5173 26.5172C34.1317 18.9028 43.1713 12.8628 53.12 8.74187C63.0687 4.62099 73.7316 2.5 84.5 2.5C95.2684 2.5 105.931 4.621 115.88 8.74188C125.829 12.8628 134.868 18.9028 142.483 26.5173C150.097 34.1317 156.137 43.1713 160.258 53.12C164.379 63.0687 166.5 73.7316 166.5 84.5L166.5 84.5Z"
              stroke="url(#paint0_linear_1_52)"
              strokeOpacity="0.1"
              strokeWidth="4"
              strokeDasharray="530"
              strokeDashoffset={530 - (530 * oddsShown) / 100}
              style={{
                transition: "stroke-dashoffset 0.5s ease-in-out",
                transform:
                  rollType === "UNDER"
                    ? "rotate(90deg) scale(-1, 1)"
                    : "rotate(-90deg)",
                transformOrigin: "center",
              }}
            />
            <defs>
              <linearGradient
                id="paint0_linear_1_52"
                x1="84.5"
                y1="0.5"
                x2="84.5"
                y2="168.5"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="white" />
                <stop offset="1" stopColor="#FFFFFF20" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default UpgraderWheel;
