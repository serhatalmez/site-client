"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import type {
  IBattleUser,
  ICase,
  ICaseBattle,
  ICaseSkin,
} from "@/features/battles/types";
import { SOUND_KEYS } from "@/features/sound/type";

import { generateGoldenItems, generateItems } from "../../lib/spinner";
import { GameEndState } from "./game-end-state";
import PreparingState from "./preparing-state";
import { SpinnerItem } from "./spinner-item";

// Constants moved to top level

const CONSTANTS = {
  ACTIVE_ITEMS: 10,
  GAP: 24,
  TOTAL_TICKETS: 100000,
  NUMBER_OF_ITEMS: 50,
  SOUND_THROTTLE: 60,
} as const;

// Separate types into their own interfaces
interface SpinnerProps {
  type: "BATTLE" | "SOLO";
  user?: IBattleUser;
  battle?: ICaseBattle;
  caseData?: ICase;
  drops?: ICaseSkin[];
  seat?: number;
  className?: string;
  isVertical?: boolean;
  onFinish?: () => void;
}

// Separate utility functions
const generateSeed = (
  battleId: string,
  crateId: string,
  round: number,
  seat: number,
  isSolo?: boolean,
) =>
  `${battleId}-${crateId}-${round}-${seat}${isSolo ? `-${Math.random()}` : ""}`;

const Spinner: React.FC<SpinnerProps> = ({
  user,
  seat,
  battle,
  caseData,
  type,
  className,
  drops,
  isVertical = true,
  onFinish,
}) => {
  const spinnerRef = useRef<HTMLDivElement>(null);

  const { playSound, me, serverInfo } = useAppStore(
    useShallow((state) => ({
      playSound: state.playSound,
      me: state.me,
      serverInfo: state.serverInfo,
    })),
  );

  const state = battle?.state || "PREPARING";

  // const [currentTile, setCurrentTile] = useState(0);
  const [lastSoundTime, setLastSoundTime] = useState(0);
  const [highlightItem, setHighlightItem] = useState(false);
  const [isGoldenSpin, setIsGoldenSpin] = useState(false);
  const [timoutIds, setTimeoutIds] = useState<NodeJS.Timeout[]>([]);

  const currentRound = useMemo(() => (drops?.length || 1) - 1, [drops?.length]);

  const isEnded = battle?.state === "FINISHED";

  useEffect(() => {
    if (spinnerRef.current) {
      spinnerRef.current.style.transition = `transform 0ms`;
      spinnerRef.current.style.transform = ``;
    }
  }, [isVertical]);

  const currentCase = useMemo(() => {
    if (caseData) {
      return caseData;
    }

    if (!battle?.cases) return null;

    const flatCases = battle.cases.reduce<ICase[]>((acc, caseItem) => {
      return acc.concat(Array(caseItem.amount || 1).fill(caseItem));
    }, []);

    return flatCases[currentRound] || null;
  }, [battle?.cases, caseData, currentRound]);

  const isPreparing = state === "PREPARING";
  const isSelf = battle?.createdBy === me?.id;
  const isSolo = type === "SOLO";
  const isGoldenSpinEnabled = battle?.isGoldenSpin;
  const isRunning = currentRound >= 0 && !isEnded;
  const wonAmountPerPlayer = battle?.winners?.winningTeamUsers?.includes(
    user?.id || "",
  )
    ? battle.winners.amountPerPlayer
    : 0;

  const winningItem = useMemo(() => {
    if (caseData?.skins && drops?.[currentRound]) {
      return drops?.[currentRound];
    }

    if (!currentCase?.skins || currentRound < 0) return null;

    return (
      currentCase.skins.find(
        (skin) => skin.id === user?.drops?.[currentRound],
      ) || null
    );
  }, [caseData?.skins, drops, currentRound, currentCase?.skins, user?.drops]);

  // Memoized items generation
  const generatedItems = useMemo(() => {
    if (!currentCase) return [];
    if (!battle?.spin && type !== "SOLO") return [];

    const seed = generateSeed(
      battle?.id || "",
      currentCase?.id.toString(),
      currentRound,
      seat || 0,
      isSolo,
    );

    return generateItems({
      seed,
      winningItem,
      currentCase,
      isGoldenSpinEnabled,
    });
  }, [
    battle?.id,
    currentCase,
    currentRound,
    isGoldenSpinEnabled,
    battle?.spin,
    isSolo,
    seat,
    type,
    winningItem,
  ]);

  const generatedGoldenItems = useMemo(() => {
    if (!currentCase) return [];

    if (currentRound < 0) return [];
    if (!user) return [];
    if (!winningItem) return [];

    const seed = generateSeed(
      battle?.id || "",
      currentCase?.id.toString(),
      currentRound,
      seat || 0,
      isSolo,
    );

    return generateGoldenItems({ seed, winningItem, currentCase });
  }, [battle?.id, currentCase, currentRound, seat, user, winningItem, isSolo]);

  // Throttled sound playing
  const throttledPlaySound = useCallback(
    (soundKey: keyof typeof SOUND_KEYS) => {
      const now = Date.now();
      if (now - lastSoundTime >= CONSTANTS.SOUND_THROTTLE) {
        if (isEnded) return;
        playSound(soundKey);
        setLastSoundTime(now);
      }
    },
    [isEnded, lastSoundTime, playSound],
  );

  const useVertical = useMemo(() => (isVertical ? 0 : 1), [isVertical]);

  // Animation update handler
  const handleUpdate = useCallback(
    (newTile: number) => {
      const activeTile = document.getElementById(
        `spinner-item-${seat}-${newTile - (1 + useVertical)}`,
      );
      const leavingTile = document.getElementById(
        `spinner-item-${seat}-${newTile - (2 + useVertical)}`,
      );
      // I want to scale up the spinner-item that is currently in the middle of the screen
      const currentPosition =
        spinnerRef.current?.getBoundingClientRect().bottom;

      if (!currentPosition) return;

      if (newTile === 0) return;

      // if (currentTile === newTile) return;

      if (newTile >= 15) {
        if (
          activeTile &&
          activeTile.style &&
          leavingTile &&
          leavingTile.style &&
          newTile < 42 + useVertical
        ) {
          activeTile.style.scale = "1.2";
          leavingTile.style.scale = "1";
          activeTile.style.opacity = "1";
          leavingTile.style.opacity = "0.5";
        }
        if (seat === 0 || isGoldenSpin || isSolo) {
          throttledPlaySound(SOUND_KEYS.BATTLES_CLICK);
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [seat, throttledPlaySound, playSound],
  );

  // Run spin animation
  useEffect(() => {
    if (!winningItem?.name) return;
    if (!currentCase) return;
    if (isEnded) return;
    if (!battle?.spin && type !== "SOLO") return;
    if (!serverInfo) return;
    const isFastSpin = isSolo ? false : battle?.isFastSpin;

    const isGoldenSpinRound =
      winningItem && winningItem.price >= currentCase.price! * 3;

    const isGoldenSpinEnabled = isSolo ? false : battle?.isGoldenSpin;
    let isGoldenRound = false;

    if (
      battle?.duration === serverInfo.spinnerTimings.GOLDEN_SPIN &&
      isGoldenSpinEnabled &&
      !isFastSpin
    ) {
      isGoldenRound = true;
    }

    if (
      battle?.duration === serverInfo.spinnerTimings.FAST_GOLDEN_SPIN &&
      isGoldenSpinEnabled &&
      isFastSpin
    ) {
      isGoldenRound = true;
    }

    let currentDuration = 0;

    if (!serverInfo?.spinnerTimings) return;

    if (serverInfo?.spinnerTimings) {
      if (isFastSpin) {
        if (isGoldenSpinEnabled && isGoldenRound && isGoldenSpinRound) {
          currentDuration = serverInfo.spinnerTimings.FAST_GOLDEN_SPIN;
        } else {
          currentDuration = serverInfo.spinnerTimings.FAST_SPIN;
        }
      } else {
        if (isGoldenSpinEnabled && isGoldenRound && isGoldenSpinRound) {
          currentDuration = serverInfo.spinnerTimings.GOLDEN_SPIN;
        } else {
          currentDuration = serverInfo.spinnerTimings.NORMAL_SPIN;
        }
      }
    }

    if (isGoldenRound && isGoldenSpinRound) {
      currentDuration = currentDuration / 2;
    }

    setIsGoldenSpin(false);

    const runSpinnerAnimation = async (goldenSpin = false) => {
      if (!goldenSpin) {
        setIsGoldenSpin(false);
      }

      setHighlightItem(false);

      requestAnimationFrame(handleUpdate);

      for (const timeoutId of timoutIds) {
        clearTimeout(timeoutId);
      }

      setTimeoutIds([]);

      if (spinnerRef.current) {
        spinnerRef.current.style.transition = `transform 0ms`;
        spinnerRef.current.style.transform = `translate3d(0, 0px, 0)`;
      }

      const ITEM_HEIGHT = 150;
      const ITEM_WIDTH = 172;
      const ITEM_GAP = 12;

      const transform =
        (isVertical ? ITEM_HEIGHT + ITEM_GAP : ITEM_WIDTH + ITEM_GAP) *
          (CONSTANTS.NUMBER_OF_ITEMS - (isVertical ? 11 : 11)) -
        (!isVertical ? 4325 : 3800);

      const timeoutId = setTimeout(() => {
        if (spinnerRef.current) {
          // +- 60
          const randomPositon = Math.random() * 150 - 75;

          spinnerRef.current.style.transition = `transform ${currentDuration - 2700}ms cubic-bezier(0.25, 1, 0.5, 1)`;

          spinnerRef.current.style.transform = `translate3d(${isVertical ? "0" : `-${transform + randomPositon}px`}, ${
            !isVertical ? "0" : `-${transform + randomPositon}px`
          }, 0)`;

          const correctingTimeoutId = setTimeout(() => {
            if (spinnerRef.current) {
              spinnerRef.current.style.transition = `transform 120ms`;

              spinnerRef.current.style.transform = `translate3d(${isVertical ? "0" : `-${transform}px`}, ${
                !isVertical ? "0" : `-${transform}px`
              }, 0)`;
            }

            const highlightTimeoutId = setTimeout(() => {
              setHighlightItem(true);

              if (isGoldenRound && !goldenSpin && isGoldenSpinRound) {
                const goldenTimeoutId = setTimeout(() => {
                  setIsGoldenSpin(true);
                  currentDuration = currentDuration * 0.7;
                  runSpinnerAnimation(true);
                }, 3000);

                setTimeoutIds([...timoutIds, goldenTimeoutId]);
              } else {
                if (seat === 0 || goldenSpin || isSolo) {
                  playSound(SOUND_KEYS.GOLD_BAG);
                  onFinish?.();

                  setTimeout(() => {
                    if (isSolo && spinnerRef.current) {
                      // spinnerRef.current.style.transition = `transform 0ms`;
                      // spinnerRef.current.style.transform = ``;
                    }
                  }, 3000);
                }

                setTimeoutIds([...timoutIds, timeoutId]);
              }

              const highlightTimeoutId = setTimeout(() => {
                if (!isSolo) {
                  setHighlightItem(false);
                }
              }, 3000);

              setTimeoutIds([...timoutIds, highlightTimeoutId]);

              return;
            }, 200);

            setTimeoutIds([...timoutIds, highlightTimeoutId]);
          }, currentDuration - 2800);

          setTimeoutIds([...timoutIds, correctingTimeoutId]);
        }
      }, 500);

      setTimeoutIds([...timoutIds, timeoutId]);

      // playSound(SOUND_KEYS.GOLD_SPIN);
    };

    runSpinnerAnimation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentRound, winningItem, battle?.id, currentCase, seat, playSound]);

  return (
    <div
      className={twMerge(
        "relative grow-1 flex h-full items-center justify-center overflow-hidden max-md:h-48 w-full",
        className,
        isVertical ? "h-full w-full max-md:min-h-64" : "w-full h-80",
      )}
    >
      <div className="mask-me relative top-0 flex size-full items-center">
        {(user || isSolo) && !isEnded && currentCase && (
          <div
            className={twMerge(
              "absolute flex size-full flex-col items-center justify-center gap-3",
              isVertical
                ? "flex-col top-0 translate-y-[3800px]"
                : "flex-row -translate-x-[2300px]",
            )}
            id={`spinner-tape-${seat ?? "solo"}`}
            ref={spinnerRef}
          >
            {isGoldenSpin
              ? generatedGoldenItems.map((item, index) => (
                  <SpinnerItem
                    id={`spinner-item-${seat}-${index}`}
                    key={`${item.id}-${index}`}
                    item={item}
                    highlightItem={highlightItem && index === 40}
                    // isActive={index === currentTile}
                    winningItem={winningItem}
                    currentCase={currentCase}
                    seat={seat || 0}
                    onUpdate={() => handleUpdate(index)}
                  />
                ))
              : generatedItems.map((item, index) => (
                  <SpinnerItem
                    id={`spinner-item-${seat}-${index}`}
                    key={`${item.id}-${index}`}
                    item={item}
                    seat={seat || 0}
                    // isActive={index === currentTile}
                    highlightItem={highlightItem && index === 40}
                    winningItem={winningItem}
                    currentCase={currentCase}
                    onUpdate={() => handleUpdate(index)}
                  />
                ))}
          </div>
        )}
        <div className="from-bg-secondary to-bg-secondary absolute size-full bg-gradient-to-r via-transparent" />
      </div>

      {isPreparing && !isSolo && (
        <PreparingState
          id={battle?.id}
          user={user}
          isSelf={isSelf}
          joinPrice={battle?.joinCost}
        />
      )}

      {!isSolo && (
        <GameEndState
          isEnded={isEnded}
          user={user}
          amountWon={wonAmountPerPlayer}
        />
      )}
    </div>
  );
};

export default Spinner;
