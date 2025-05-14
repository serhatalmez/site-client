/* eslint-disable no-console */
"use client";

import React, { useEffect, useRef, useState } from "react";

import { playGoldSpinner } from "@/app/battles/[id]/components/util/play-gold-anim";
import { SOUND_KEYS } from "@/constants/sounds";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import type {
  CaseSkinInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
import type { IServerInfo } from "@/features/site/types";
import { soundManager } from "@/features/sound/sound-manager";
import { cn } from "@/lib/utils";

import {
  generateGoldenItems,
  generateItems,
} from "../../app/battles/lib/spinner";
import SpinnerItem from "./spinner-item";

// Constants for the spinner
const CONSTANTS = {
  ACTIVE_ITEMS: 10,
  GAP: 24,
  TOTAL_TICKETS: 100000,
  NUMBER_OF_ITEMS: 50,
  SOUND_THROTTLE: 60,
  VERTICAL: {
    INITIAL_POSITION: 3800,
    MOBILE_INITIAL_POSITION: 1479,
  },
  HORIZONTAL: {
    INITIAL_POSITION: 3800,
    MOBILE_INITIAL_POSITION: 900,
  },
} as const;

interface CaseSpinnerProps {
  orientation: "vertical" | "horizontal";
  drops: CaseSkinInterface[];
  currentCase: CaseWithSkinsInterface | null;
  serverInfo: IServerInfo;
  isGoldenSpinEnabled?: boolean;
  isFastSpinEnabled?: boolean;
  seed?: string;
}

const generateSeed = (id: string | number, timestamp: number = Date.now()) =>
  `case-${id}-${timestamp}`;

export default function CaseSpinner({
  orientation = "vertical",
  drops,
  currentCase,
  serverInfo,
  isGoldenSpinEnabled = false,
  isFastSpinEnabled = false,
  seed,
}: CaseSpinnerProps) {
  const spinnerRef = useRef<HTMLDivElement>(null);
  const spinnerHolderRef = useRef<HTMLDivElement>(null);
  const { isMobile } = useDeviceSize();
  const timeoutIdsRef = useRef<NodeJS.Timeout[]>([]);
  const [isGoldenSpin, setIsGoldenSpin] = useState(false);
  const [generatedItems, setGeneratedItems] = useState<CaseSkinInterface[]>([]);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const spinTimeRef = useRef<number | null>(null);
  const isHorizontal = orientation === "horizontal";

  useEffect(() => {
    if (!currentCase || !drops.length) return;

    const winningItem = drops[0];
    const isGold =
      winningItem &&
      currentCase.price &&
      winningItem.price >= currentCase.price * 3;
    setIsGoldenSpin(!!(isGold && isGoldenSpinEnabled));
  }, [drops, currentCase, isGoldenSpinEnabled]);

  function getNormalItems(winningItem: CaseSkinInterface | null) {
    if (!currentCase) return [];

    const seedString = seed || generateSeed(currentCase.id);

    return generateItems({
      seed: seedString,
      winningItem,
      currentCase,
      isGoldenSpinEnabled,
    });
  }

  function getGoldenItems(winningItem: CaseSkinInterface) {
    if (!currentCase) return [];

    const seedString = seed || generateSeed(currentCase.id);

    return generateGoldenItems({
      seed: seedString,
      winningItem,
      currentCase,
    });
  }

  useEffect(() => {
    if (!currentCase || !drops.length || !serverInfo || !isGoldenSpin) return;

    const winningItem = drops[0];

    setTimeout(
      () => {
        soundManager.play(SOUND_KEYS.GOLD_SPIN);

        playGoldSpinner(`csg-special-spinner-item-0-0-40`);
        console.log("golden spin activated for solo case");

        setTimeout(() => {
          const items = getGoldenItems(winningItem);
          spinTimeRef.current = isFastSpinEnabled
            ? serverInfo.spinnerTimings.FAST_GOLDEN_SPIN
            : serverInfo.spinnerTimings.GOLDEN_SPIN;

          setGeneratedItems(items);
        }, serverInfo.spinnerTimings.GOLDEN_ANIMATION);
      },
      (spinTimeRef.current || 0) + serverInfo.spinnerTimings.CENTER_DELAY,
    );
  }, [isGoldenSpin, serverInfo]);

  useEffect(() => {
    if (!currentCase || !drops.length) return;

    const winningItem = drops[0];
    const items = getNormalItems(winningItem);

    spinTimeRef.current = isFastSpinEnabled
      ? serverInfo.spinnerTimings.FAST_SPIN
      : serverInfo.spinnerTimings.NORMAL_SPIN;

    setGeneratedItems(items);
  }, [drops, currentCase]);

  const ITEM_SIZE = isMobile ? 56 : 150;
  const ITEM_GAP = 12;

  useEffect(() => {
    timeoutIdsRef.current.forEach(clearTimeout);
    timeoutIdsRef.current = [];

    const activeTileInfo = document.getElementById(`spinner-item-0-0-40-info`);
    const activeTileImg = document.getElementById(`spinner-item-0-0-40-img`);

    if (activeTileInfo && activeTileImg) {
      activeTileInfo.style.transition = "all 0ms";
      activeTileInfo.style.opacity = "0";

      if (isHorizontal) {
        activeTileInfo.style.marginLeft = "110px";
      } else {
        activeTileInfo.style.marginTop = "110px";
      }

      activeTileImg.style.animation = "none";

      if (isHorizontal) {
        activeTileImg.style.marginLeft = "0px";
      } else {
        activeTileImg.style.marginTop = "0px";
      }

      activeTileImg.style.filter = "brightness(1)";
    }

    if (spinnerRef.current) {
      spinnerRef.current.style.transition = `transform 0s`;

      if (isHorizontal) {
        const initialPosition = isMobile
          ? CONSTANTS.HORIZONTAL.MOBILE_INITIAL_POSITION
          : CONSTANTS.HORIZONTAL.INITIAL_POSITION;

        spinnerRef.current.style.transform = `translate3d(${initialPosition}px, 0, 0)`;
      } else {
        const initialPosition = isMobile
          ? CONSTANTS.VERTICAL.MOBILE_INITIAL_POSITION
          : CONSTANTS.VERTICAL.INITIAL_POSITION;

        spinnerRef.current.style.transform = `translate3d(0, ${initialPosition}px, 0)`;
      }
    }

    if (!generatedItems.length || spinTimeRef.current === null) return;

    const itemOffset = isMobile ? 10.5 : 11;
    const globalOffset = isMobile ? 1603 : 3800;
    const itemDimension = isHorizontal
      ? ITEM_SIZE + ITEM_GAP
      : ITEM_SIZE + ITEM_GAP;

    const transform =
      itemDimension * (CONSTANTS.NUMBER_OF_ITEMS - itemOffset) - globalOffset;

    const timeoutId = setTimeout(() => {
      if (!spinnerRef.current || spinTimeRef.current === null) return;

      const randomPosition = Math.random() * (ITEM_SIZE - ITEM_SIZE / 2 - 10);

      spinnerRef.current.style.transition = `transform ${spinTimeRef.current}ms cubic-bezier(0.22, 1, 0.6, 1)`;

      if (isHorizontal) {
        spinnerRef.current.style.transform = `translate3d(-${transform + randomPosition}px, 0, 0)`;
      } else {
        spinnerRef.current.style.transform = `translate3d(0, -${transform + randomPosition}px, 0)`;
      }

      const correctingTimeoutId = setTimeout(() => {
        const highlightTimeoutId = setTimeout(() => {
          soundManager.play(SOUND_KEYS.BATTLE_BAG_DROP);

          if (spinnerRef.current) {
            spinnerRef.current.style.transition = `transform .1s linear`;

            if (isHorizontal) {
              spinnerRef.current.style.transform = `translate3d(-${transform}px, 0, 0)`;
            } else {
              spinnerRef.current.style.transform = `translate3d(0, -${transform}px, 0)`;
            }

            // Animate the winning item
            if (activeTileInfo && activeTileImg) {
              activeTileInfo.style.transition = `all ${serverInfo.spinnerTimings.CENTER_DELAY}ms`;
              activeTileInfo.style.opacity = "1";

              if (isHorizontal) {
                activeTileInfo.style.marginLeft = "135px";
                activeTileImg.style.marginLeft = "-25px";
                activeTileImg.style.animation = "wiggleX 1.4s ease infinite";
              } else {
                activeTileInfo.style.marginTop = "135px";
                activeTileImg.style.marginTop = "-25px";
                activeTileImg.style.animation = "wiggleY 1.4s ease infinite";
              }

              activeTileImg.style.transition = `all ${serverInfo.spinnerTimings.CENTER_DELAY}ms`;
              activeTileImg.style.filter = "brightness(1.2)";
            }
          }

          timeoutIdsRef.current.push(timeoutId);
        }, 250);

        timeoutIdsRef.current.push(highlightTimeoutId);
      }, spinTimeRef.current);

      timeoutIdsRef.current.push(correctingTimeoutId);
    }, 50);

    // Clean up function
    return () => {
      timeoutIdsRef.current.forEach(clearTimeout);
    };
  }, [generatedItems, drops, isHorizontal, isMobile, serverInfo]);

  // Handle item scaling and sound effects during spin
  const lastScaledIndexRef = useRef<number | null>(null);

  useEffect(() => {
    if (!spinnerHolderRef.current || !itemRefs.current.length) return;
    const marker = document.getElementById("csg-spinner-center-marker");

    const findClosestToCenter = () => {
      const container = spinnerHolderRef.current;
      if (!container || !marker) return;

      const markerRect = marker.getBoundingClientRect();

      // For horizontal orientation, we compare x coordinates, for vertical we compare y
      const markerCenter = isHorizontal
        ? markerRect.left + markerRect.width / 2
        : markerRect.top + markerRect.height / 2;

      let newScaledIndex: number | null = null;

      itemRefs.current.forEach((ref, index) => {
        if (!ref) return;

        const rect = ref.getBoundingClientRect();
        const itemCenter = isHorizontal
          ? rect.left + rect.width / 2
          : rect.top + rect.height / 2;

        const distance = Math.abs(itemCenter - markerCenter);
        const shouldScale = distance < ITEM_SIZE / 2;

        if (shouldScale) {
          newScaledIndex = index;
          ref.style.transform = `scale(1.03)`;
          ref.style.transition = "all 0.2s ease";
          ref.style.opacity = "1";
        } else {
          ref.style.transform = `scale(0.87)`;
          ref.style.opacity = "0.45";
          ref.style.transition = "all 0.2s ease";
        }
      });

      // Play sound only when the scaled item changes
      if (
        newScaledIndex !== null &&
        newScaledIndex !== lastScaledIndexRef.current
      ) {
        soundManager.play(SOUND_KEYS.BATTLES_CLICK);
        lastScaledIndexRef.current = newScaledIndex;
      }
    };

    findClosestToCenter();

    const intervalId = setInterval(() => {
      findClosestToCenter();
    }, 1000 / 45); // ~45fps

    return () => {
      clearInterval(intervalId);
    };
  }, [generatedItems, isHorizontal]);

  return (
    <div
      className={cn(
        "relative grow-1 flex h-full w-full items-center justify-center",
      )}
      ref={spinnerHolderRef}
    >
      <div
        className={cn(
          "relative top-0 flex items-center size-full overflow-hidden",
        )}
      >
        <div
          id="csg-spinner-center-marker"
          className={cn(
            "absolute z-20",
            isHorizontal
              ? "h-full w-[2px] left-1/2 transform -translate-x-1/2 bg-gradient-to-b from-transparent via-gold-light-1 to-transparent"
              : "w-full h-[2px] top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-transparent via-gold-light-1 to-transparent",
          )}
        ></div>

        <div
          className={cn(
            "absolute",
            isHorizontal
              ? "flex-row items-center justify-start h-full left-0 translate-x-[3800px]"
              : "flex-col items-center justify-start w-full top-0 translate-y-[3800px]",
          )}
          style={{
            willChange: "transform",
            display: "flex",
            gap: `${ITEM_GAP}px`,
          }}
          ref={spinnerRef}
        >
          {generatedItems.map((item, index) => (
            <div
              key={index}
              data-index={index}
              ref={(el) => {
                if (el) itemRefs.current[index] = el;
              }}
              className={cn(
                isHorizontal
                  ? "w-[150px] h-[150px] md:w-[150px] md:h-[150px]"
                  : "h-[56px] md:h-[150px] w-full",
                "relative opacity-100 scale-[0.87]",
              )}
            >
              <SpinnerItem
                orientation={orientation}
                index={index}
                item={item}
                currentCase={currentCase}
                seat={0}
                currentRound={0}
              />
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes wiggleY {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        @keyframes wiggleX {
          0%,
          100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(-4px);
          }
        }
      `}</style>
    </div>
  );
}
