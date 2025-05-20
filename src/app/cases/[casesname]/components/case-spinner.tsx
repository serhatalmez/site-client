/* eslint-disable no-console */
"use client";

import React, { useEffect, useRef, useState } from "react";

import SpinItem from "@/app/battles/[id]/components/spin-item";
import { playGoldSpinner } from "@/app/battles/[id]/components/util/play-gold-anim";
import { generateGoldenItems, generateItems } from "@/app/battles/lib/spinner";
import { SOUND_KEYS } from "@/constants/sounds";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import type {
  CaseBattleInterface,
  CaseSkinInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
import type { IServerInfo } from "@/features/site/types";
import { soundManager } from "@/features/sound/sound-manager";
import { cn } from "@/lib/utils";

// Constants moved to top level
const CONSTANTS = {
  ACTIVE_ITEMS: 10,
  GAP: 24,
  TOTAL_TICKETS: 100000,
  NUMBER_OF_ITEMS: 50,
  SOUND_THROTTLE: 60,
  INITIAL_VERTICAL_POSITION: 3800,
  MOBILE_INITIAL_VERTICAL_POSITION: 1479,
  INITIAL_HORIZONTAL_POSITION: 3800,
  MOBILE_INITIAL_HORIZONTAL_POSITION: 900,
} as const;

// Separate types into their own interfaces
interface SpinnerProps {
  drops: CaseSkinInterface[];
  seat?: number;
  publicSeed?: string;
  currentRound: number;
  currentCase: CaseWithSkinsInterface | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  serverInfo: IServerInfo;
  orientation: string;
}

// Separate utility functions
const generateSeed = (
  battleId: string,
  crateId: string,
  round: number,
  seat: number,
) => `${battleId}-${crateId}-${round}-${seat}`;

export default function Spinner({
  seat,
  drops,
  currentRound,
  currentCase,
  serverInfo,
  orientation,
}: SpinnerProps) {
  const spinnerRef = useRef<HTMLDivElement>(null);
  const spinnerHolderRef = useRef<HTMLDivElement>(null);
  const { isMobile } = useDeviceSize();
  const timeoutIdsRef = useRef<NodeJS.Timeout[]>([]);
  const [isGoldenSpinRound, setIsGoldenSpinRound] = useState(false);
  const [generatedItems, setGeneratedItems] = useState<CaseSkinInterface[]>([]);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const spinTimeRef = useRef<number | null>(null);

  const isFastSpinBattleRef = useRef<boolean>(false);

  function getNormalItems({
    currentRound,
    currentCase,
    battle,
    seat,
    winningItem,
  }: {
    currentRound: number;
    currentCase: CaseWithSkinsInterface;
    battle: CaseBattleInterface | undefined;
    seat: number | undefined;
    winningItem: CaseSkinInterface | null;
  }) {
    if (!currentCase || currentRound < 0 || !battle) return [];

    const seed = generateSeed(
      battle.id || "",
      currentCase?.id.toString(),
      currentRound,
      seat || 0,
    );

    const isGoldenSpinEnabled = false;

    return generateItems({
      seed,
      winningItem,
      currentCase,
      isGoldenSpinEnabled,
    });
  }

  function generatedGoldenItems({
    currentRound,
    currentCase,
    battle,
    seat,
    winningItem,
  }: {
    currentRound: number;
    currentCase: CaseWithSkinsInterface;
    battle: CaseBattleInterface;
    seat: number;
    winningItem: CaseSkinInterface;
  }) {
    if (!currentCase) return [];

    if (currentRound < 0) return [];

    const seed = generateSeed(
      battle?.id || "",
      currentCase?.id.toString(),
      currentRound,
      seat || 0,
    );

    return generateGoldenItems({ seed, winningItem, currentCase });
  }

  useEffect(() => {
    if (!currentCase || currentRound < 0) return;

    const winningItem = drops[currentRound];

    const isGold = winningItem && winningItem.price >= currentCase.price * 3;

    setIsGoldenSpinRound(isGold);
  }, [currentRound, currentCase]);

  useEffect(() => {
    if (
      !serverInfo ||
      currentRound < 0 ||
      !currentCase ||
      seat === undefined ||
      spinTimeRef.current === null
    )
      return;

    const winningItem = drops[currentRound];

    if (isGoldenSpinRound) {
      setTimeout(() => {
        soundManager.play(SOUND_KEYS.GOLD_SPIN);

        playGoldSpinner(
          `csg-special-spinner-item-${currentRound}-${seat}-${40}-gold`,
        );
        console.log("golden", isGoldenSpinRound, "for", seat);

        setTimeout(() => {
          const items = generatedGoldenItems({
            currentRound,
            currentCase,
            battle: {} as CaseBattleInterface,
            seat,
            winningItem,
          });
          spinTimeRef.current = isFastSpinBattleRef.current
            ? serverInfo.spinnerTimings.FAST_GOLDEN_SPIN
            : serverInfo.spinnerTimings.GOLDEN_SPIN;

          setGeneratedItems(items);
        }, serverInfo.spinnerTimings.GOLDEN_ANIMATION);
      }, spinTimeRef.current + serverInfo.spinnerTimings.CENTER_DELAY);
    }
  }, [isGoldenSpinRound]);

  useEffect(() => {
    if (currentRound < 0 || !currentCase || seat === undefined) return;

    const winningItem = drops[currentRound];

    const items = getNormalItems({
      currentRound,
      currentCase,
      battle: {} as CaseBattleInterface,
      seat,
      winningItem,
    });

    spinTimeRef.current = isFastSpinBattleRef.current
      ? serverInfo.spinnerTimings.FAST_SPIN
      : serverInfo.spinnerTimings.NORMAL_SPIN;

    setGeneratedItems(items);
  }, [currentRound]);

  const ITEM_HEIGHT = isMobile ? 56 : 150;
  const ITEM_GAP = 12;

  useEffect(() => {
    window.triggerSpinnerAnimation = triggerSpinnerAnimation;

    return () => {
      delete window.triggerSpinnerAnimation;
    };
  }, []);

  const triggerSpinnerAnimation = () => {
    const activeTileInfo = document.getElementById(
      `spinner-item-${currentRound}-${seat}-${40}-info`,
    );
    const activeTileImg = document.getElementById(
      `spinner-item-${currentRound}-${seat}-${40}-img`,
    );

    if (activeTileInfo && activeTileImg) {
      activeTileInfo.style.transition = "all 0ms";
      activeTileInfo.style.opacity = "0";
      activeTileInfo.style.marginTop = "110px";

      activeTileImg.style.animation = "none";
      activeTileImg.style.marginTop = "0px";
      activeTileImg.style.filter = "brightness(1)";
    }

    if (spinnerRef.current) {
      spinnerRef.current.style.transition = `transform 0s`;
      spinnerRef.current.style.transform = `translate3d(0, ${
        isMobile
          ? CONSTANTS.MOBILE_INITIAL_VERTICAL_POSITION
          : CONSTANTS.INITIAL_VERTICAL_POSITION
      }px, 0)`;
    }

    const itemOffset = isMobile ? 10.5 : 11;
    const globalOffset = isMobile ? 1603 : 3800;

    const transform =
      (ITEM_HEIGHT + ITEM_GAP) * (CONSTANTS.NUMBER_OF_ITEMS - itemOffset) -
      globalOffset;

    const timeoutId = setTimeout(() => {
      if (spinnerRef.current && spinTimeRef.current !== null) {
        const randomPosition =
          Math.random() * (ITEM_HEIGHT - ITEM_HEIGHT / 2 - 10);

        spinnerRef.current.style.transition = `transform ${spinTimeRef.current}ms cubic-bezier(0.22, 1, 0.6, 1)`;
        spinnerRef.current.style.transform = `translate3d(0, -${
          transform + randomPosition
        }px, 0)`;

        const correctingTimeoutId = setTimeout(() => {
          const highlightTimeoutId = setTimeout(() => {
            soundManager.play(SOUND_KEYS.BATTLE_BAG_DROP);

            if (spinnerRef.current) {
              spinnerRef.current.style.transition = `transform .1s linear`;
              spinnerRef.current.style.transform = `translate3d(0, -${transform}px, 0)`;

              if (activeTileInfo && activeTileImg) {
                activeTileInfo.style.transition = `all ${serverInfo.spinnerTimings.CENTER_DELAY}ms`;
                activeTileInfo.style.opacity = "1";
                activeTileInfo.style.marginTop = "135px";

                activeTileImg.style.animation = "wiggleY 1.4s ease infinite";
                activeTileImg.style.transition = `all ${serverInfo.spinnerTimings.CENTER_DELAY}ms`;
                activeTileImg.style.marginTop = "-25px";
                activeTileImg.style.filter = "brightness(1.2)";
              }
            }

            timeoutIdsRef.current.push(timeoutId);
          }, 250);

          timeoutIdsRef.current.push(highlightTimeoutId);
        }, spinTimeRef.current);

        timeoutIdsRef.current.push(correctingTimeoutId);
      }
    }, 50);

    timeoutIdsRef.current.push(timeoutId);
  };

  const lastScaledIndexRef = useRef<number | null>(null);

  useEffect(() => {
    if (!spinnerHolderRef.current || !itemRefs.current.length) return;
    const marker = document.getElementById("csg-spinner-center-marker");

    const findClosestToCenter = () => {
      const container = spinnerHolderRef.current;
      if (!container || !marker) return;

      const markerRect = marker.getBoundingClientRect();
      const markerCenter = markerRect.top + markerRect.height / 2;

      let newScaledIndex: number | null = null;

      itemRefs.current.forEach((ref, index) => {
        if (!ref) return;

        const rect = ref.getBoundingClientRect();
        const itemCenter = rect.top + rect.height / 2;

        const distance = Math.abs(itemCenter - markerCenter);
        const shouldScale = distance < ITEM_HEIGHT / 2;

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
    }, 1000 / 32);

    return () => {
      clearInterval(intervalId);
    };
  }, [generatedItems]);

  return (
    <div
      className={cn(
        " flex h-full w-full flex-col items-center justify-center  border border-[#202430]",
      )}
      ref={spinnerHolderRef}
    >
      <div
        className={cn(
          "relative top-0 flex items-center h-full w-full overflow-hidden justify-center",
        )}
      >
        <div
          id="csg-spinner-center-marker"
          className="absolute top-1/2 h-[2px] w-full bg-red-500"
        />

        <div
          className={cn(
            "absolute flex h-full w-full flex-col items-center justify-center gap-3 top-0 translate-y-[3800px]",
          )}
          style={{ willChange: "transform" }}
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
                "h-[56px] md:h-[150px]  relative opacity-100 scale-[0.87]",
              )}
            >
              <SpinItem
                index={index}
                item={item}
                currentCase={currentCase}
                seat={seat || 0}
                currentRound={currentRound}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
