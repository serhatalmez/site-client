"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useShallow } from "zustand/react/shallow";

import AnimatedNumber from "@/components/animated-number";
import { SOUND_KEYS } from "@/constants/sounds";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { BattleStates, EBattlePlayerMode } from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  CaseSkinInterface,
  CaseWithSkinsInterface,
  DetailedBattleUserInterface,
} from "@/features/battles/types";
import { soundManager } from "@/features/sound/sound-manager";
import { cn } from "@/lib/utils";

import { ItemName } from "../../components/item-name";
import { generateGoldenItems, generateItems } from "../../lib/spinner";
import SpinItem from "./spin-item";
import { playGoldSpinner } from "./util/play-gold-anim";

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
  user?: DetailedBattleUserInterface;
  battle?: CaseBattleInterface;
  drops: CaseSkinInterface[];
  seat?: number;
  publicSeed?: string;
  currentRound: number;
  currentCase: CaseWithSkinsInterface | null;
  currentBattleState?: BattleStates;
  localClientId: string;
  isGoldenSpin: boolean;
  isFastSpin: boolean;
  isRoundGolden: boolean;
}

// Separate utility functions
const generateSeed = (
  battleId: string,
  crateId: string,
  round: number,
  seat: number,
) => `${battleId}-${crateId}-${round}-${seat}`;

export default function Spinner({
  user,
  seat,
  battle,
  drops,
  currentRound,
  currentCase,
  currentBattleState,
  isGoldenSpin,
  isFastSpin,
  isRoundGolden,
}: SpinnerProps) {
  const { serverInfo } = useAppStore(
    useShallow((state) => ({
      serverInfo: state.serverInfo,
    })),
  );

  const spinnerRef = useRef<HTMLDivElement>(null);
  const spinnerMarkerRef = useRef<HTMLDivElement>(null);
  const spinnerHolderRef = useRef<HTMLDivElement>(null);
  const { isMobile } = useDeviceSize();
  const timeoutIdsRef = useRef<NodeJS.Timeout[]>([]);
  const [isGoldenSpinRound, setIsGoldenSpinRound] = useState(false);
  const [generatedItems, setGeneratedItems] = useState<CaseSkinInterface[]>([]);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const spinTimeRef = useRef<number | null>(null);
  const wasPreviousRoundGoldRef = useRef(false);

  const displayedItem = useMemo(() => {
    if (currentRound < 0 || !drops[currentRound]) return null;
    return drops[currentRound];
  }, [currentRound, drops]);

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

    const isGoldenSpinEnabled = isGoldenSpin;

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
    if (!user) return [];

    const seed = generateSeed(
      battle?.id || "",
      currentCase?.id.toString(),
      currentRound,
      seat || 0,
    );

    return generateGoldenItems({ seed, winningItem, currentCase });
  }

  useEffect(() => {
    if (!currentCase || currentRound < 0 || !battle?.isGoldenSpin) return;

    const winningItem = drops[currentRound];
    const isGold = winningItem && winningItem.price >= currentCase.price * 3;

    setIsGoldenSpinRound(isGold);
    wasPreviousRoundGoldRef.current = isGold; // <== set here
  }, [currentRound, currentCase]);

  useEffect(() => {
    if (
      !serverInfo ||
      currentBattleState !== BattleStates.PLAYING ||
      currentRound < 0 ||
      !currentCase ||
      !user ||
      !battle ||
      seat === undefined ||
      spinTimeRef.current === null
    )
      return;

    const winningItem = drops[currentRound];

    if (isGoldenSpinRound) {
      const goldAnimationTimeout = setTimeout(
        () => {
          soundManager.play(SOUND_KEYS.GOLD_SPIN);

          void playGoldSpinner(
            document,
            `csg-special-spinner-item-${currentRound}-${seat}-${40}-gold`,
          );

          const goldTimeout = setTimeout(() => {
            const items = generatedGoldenItems({
              currentRound,
              currentCase,
              battle,
              seat,
              winningItem,
            });
            spinTimeRef.current = isFastSpin
              ? serverInfo.caseTimings.FAST_GOLDEN_SPIN
              : serverInfo.caseTimings.GOLDEN_SPIN;

            setGeneratedItems(items);
            setIsGoldenSpinRound(false);
          }, serverInfo.caseTimings.GOLDEN_ANIMATION + 500); // <== add 450ms here

          timeoutIdsRef.current.push(goldTimeout);
        },
        spinTimeRef.current + serverInfo.caseTimings.CENTER_DELAY + 450,
      );

      timeoutIdsRef.current.push(goldAnimationTimeout);
    }

    return () => {
      timeoutIdsRef.current.forEach((timeout) => clearTimeout(timeout));
    };
  }, [isGoldenSpinRound, currentRound]);

  const handleExitAnimation = useCallback(() => {
    if (!spinnerRef.current) return;
    const activeTileImg = document.getElementById(
      `spinner-item-${currentRound}-${seat}-${40}-img`,
    );
    const activeTileInfo = document.getElementById(
      `spinner-item-info-${currentRound}-${seat}`,
    );

    if (!activeTileImg) return;
    if (!serverInfo) return;
    if (!activeTileInfo) return;
    const time = isRoundGolden
      ? isFastSpin
        ? serverInfo.caseTimings.FAST_GOLDEN_SPIN
        : serverInfo.caseTimings.GOLDEN_SPIN +
          serverInfo.caseTimings.GOLDEN_ANIMATION
      : 0;
    setTimeout(() => {
      activeTileImg.style.marginTop = "0px";
      activeTileImg.style.animation = "scaleUpAndFadeOut 1s ease-in-out";
      activeTileInfo.style.opacity = "0";
    }, time + 1000);
  }, [isRoundGolden, currentRound, seat, serverInfo, isFastSpin]);

  useEffect(() => {
    if (
      currentRound < 0 ||
      !currentCase ||
      !user ||
      !battle ||
      !serverInfo ||
      seat === undefined
    )
      return;

    const winningItem = drops[currentRound];

    const items = getNormalItems({
      currentRound,
      currentCase,
      battle,
      seat,
      winningItem,
    });

    spinTimeRef.current = isFastSpin
      ? serverInfo.caseTimings.FAST_SPIN
      : serverInfo.caseTimings.NORMAL_SPIN;

    setGeneratedItems(items);
  }, [currentRound]);

  const ITEM_HEIGHT = isMobile ? 56 : 150;
  const ITEM_GAP = 12;

  useEffect(() => {
    const activeTileInfo = document.getElementById(
      `spinner-item-info-${currentRound}-${seat}`,
    );
    const activeTileImg = document.getElementById(
      `spinner-item-${currentRound}-${seat}-${40}-img`,
    );

    if (activeTileInfo && activeTileImg) {
      activeTileInfo.style.transition = "all 0ms";
      activeTileInfo.style.opacity = "0";
      activeTileInfo.style.marginTop = "95px";

      activeTileImg.style.animation = "none";
      activeTileImg.style.marginTop = "0px";
      activeTileImg.style.filter = "brightness(1)";
    }

    // timoutIdsRef.current = [];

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

        if (!serverInfo) return;

        const correctingTimeoutId = setTimeout(() => {
          const highlightTimeoutId = setTimeout(() => {
            if (seat === 0 || wasPreviousRoundGoldRef.current) {
              soundManager.play(SOUND_KEYS.BATTLE_BAG_DROP);
            }

            if (spinnerRef.current) {
              spinnerRef.current.style.transition = `transform .1s linear`;
              spinnerRef.current.style.transform = `translate3d(0, -${transform}px, 0)`;

              if (activeTileInfo && activeTileImg) {
                activeTileInfo.style.transition = `all ${serverInfo.caseTimings.CENTER_DELAY}ms`;
                activeTileInfo.style.opacity = "1";
                activeTileInfo.style.marginTop = "135px";
                activeTileImg.style.animation = "wiggleY 1.4s ease infinite";
                activeTileImg.style.transition = `all ${serverInfo.caseTimings.CENTER_DELAY}ms`;
                activeTileImg.style.marginTop = "-25px";
                activeTileImg.style.filter = "brightness(1.2)";
                handleExitAnimation();
              }
            }

            timeoutIdsRef.current.push(timeoutId);
          }, 250);

          timeoutIdsRef.current.push(highlightTimeoutId);
        }, spinTimeRef.current);

        timeoutIdsRef.current.push(correctingTimeoutId);
      }
    }, 600);
    timeoutIdsRef.current.push(timeoutId);

    return () => {
      timeoutIdsRef.current.forEach((id) => {
        clearTimeout(id);
      });
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [generatedItems, handleExitAnimation]);

  const lastScaledIndexRef = useRef<number | null>(null);

  const findClosestToCenter = useCallback(() => {
    const marker = spinnerMarkerRef.current;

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
        ref.style.opacity = "0.30";
        ref.style.transition = "all 0.2s ease";
      }
    });

    // Play sound only when the scaled item changes
    if (
      newScaledIndex !== null &&
      newScaledIndex !== lastScaledIndexRef.current
    ) {
      if (seat === 0 || wasPreviousRoundGoldRef.current) {
        soundManager.play(SOUND_KEYS.BATTLES_CLICK);
      }

      lastScaledIndexRef.current = newScaledIndex;
    }
  }, [ITEM_HEIGHT, seat]);

  useEffect(() => {
    const info = document.getElementById(
      `spinner-item-info-${currentRound}-${seat}`,
    );

    if (info) {
      info.style.opacity = "0";
      info.style.marginTop = "95px";
    }
  }, [currentRound, seat, generatedItems]);

  useEffect(() => {
    if (!spinnerHolderRef.current || !itemRefs.current.length) return;

    findClosestToCenter();

    const intervalId = setInterval(() => {
      findClosestToCenter();
    }, 1000 / 32);

    return () => {
      clearInterval(intervalId);
    };
  }, [findClosestToCenter, generatedItems]);

  return (
    <div
      className={cn(
        "relative grow-1 flex h-full w-full items-center justify-center animate-fade-in-up",
      )}
      ref={spinnerHolderRef}
    >
      <div
        className="absolute top-[40%] z-10 h-px w-full -translate-y-1/2 md:top-1/2"
        ref={spinnerMarkerRef}
      />

      {battle?.userMode === EBattlePlayerMode.THREE_V_THREE && (
        <div
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            background:
              "linear-gradient(180deg,rgba(21, 23, 30, 1) 0%, rgba(21, 23, 30, 0.75) 20%, rgba(255, 255, 255, 0) 40%, rgba(255, 255, 255, 0) 60%, rgba(21, 23, 30, 0.75) 80%, rgba(21, 23, 30, 1) 100%)",
          }}
        />
      )}

      <div
        id={`spinner-item-info-${currentRound}-${seat}`}
        className={`absolute top-1/4 z-[999] flex size-full -translate-y-1/2 flex-col items-center justify-center gap-2 opacity-0 max-md:scale-[0.8] md:top-[30%]`}
      >
        {displayedItem && (
          <>
            <div className=" relative z-[999] mt-[-100px] flex w-auto overflow-hidden truncate  md:mt-0">
              <ItemName
                spinItem
                name={displayedItem.name}
                displayWearContainer={true}
              />
            </div>
            <div className="relative z-[999] flex items-center justify-center gap-1 text-sm font-bold text-gold-light-1">
              <AnimatedNumber
                value={displayedItem.price}
                animate={false}
                showCoins
              />
            </div>
          </>
        )}
      </div>
      <div
        className={cn(
          "relative top-0 flex items-center size-full overflow-hidden",
        )}
      >
        <div
          className={cn(
            "absolute flex size-full flex-col items-center justify-center gap-3 top-0 translate-y-[3800px]",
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
                "h-[56px] md:h-[150px] relative opacity-100 scale-[0.87] w-full",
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
