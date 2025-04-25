"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useShallow } from "zustand/react/shallow";

import { SOUND_KEYS } from "@/constants/sounds";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { EBattleMode } from "@/features/battles/constants";
import type {
  IBattleUser,
  ICase,
  ICaseBattle,
  ICaseSkin,
} from "@/features/battles/types";
import { soundManager } from "@/features/sound/sound-manager";
import Seperator from "@/icons/seperator.svg";
import Versus from "@/icons/versus.svg";
import VersusMobile from "@/icons/versus-mobile.svg";
import { cn } from "@/lib/utils";

import { generateGoldenItems, generateItems } from "../../lib/spinner";
import PreparingState from "./preparing-state";
import { SpinnerItem } from "./spinner-item";

// Constants moved to top level

const CONSTANTS = {
  ACTIVE_ITEMS: 10,
  GAP: 24,
  TOTAL_TICKETS: 100000,
  NUMBER_OF_ITEMS: 50,
  SOUND_THROTTLE: 60,
  INITAL_VERTICAL_POSITION: 3800,
  MOBILE_INITIAL_VERTICAL_POSITION: 1479,
  INITAL_HORIZONTAL_POSITION: 3800,
  MOBILE_INITIAL_HORIZONTAL_POSITION: 900,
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
  const spinnerHolderRef = useRef<HTMLDivElement>(null);
  const lastSoundTimeRef = useRef(0);

  const { me, serverInfo } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      serverInfo: state.serverInfo,
    })),
  );

  const hasPlayers = useMemo(() => {
    if (!battle || !battle.users) return false;
    const players = battle.users;
    return players.length > 1;
  }, [battle]);

  const { isMobile } = useDeviceSize();

  const state = battle?.state || "PREPARING";

  const [highlightItem, setHighlightItem] = useState(false);
  const [isGoldenSpin, setIsGoldenSpin] = useState(false);
  const [timoutIds, setTimeoutIds] = useState<NodeJS.Timeout[]>([]);

  const currentRound = useMemo(() => (drops?.length || 1) - 1, [drops?.length]);

  const isEnded = battle?.state === "FINISHED";

  useEffect(() => {
    if (spinnerRef.current) {
      spinnerRef.current.style.transition = `transform 0ms`;
      if (isVertical) {
        spinnerRef.current.style.transform = `translate3d(0, ${isMobile ? CONSTANTS.MOBILE_INITIAL_VERTICAL_POSITION : CONSTANTS.INITAL_VERTICAL_POSITION}px, 0)`;
      } else {
        spinnerRef.current.style.transform = `translate3d(${isMobile ? CONSTANTS.MOBILE_INITIAL_HORIZONTAL_POSITION : CONSTANTS.INITAL_HORIZONTAL_POSITION}px, 0, 0)`;
      }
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

  const throttledPlaySound = useCallback(
    (soundKey: keyof typeof SOUND_KEYS) => {
      if (isEnded) return;

      const now = Date.now();
      if (now - lastSoundTimeRef.current >= CONSTANTS.SOUND_THROTTLE) {
        soundManager.play(soundKey);
        lastSoundTimeRef.current = now;
      }
    },
    [isEnded],
  );

  const useVertical = useMemo(
    () => (isVertical ? 0 : isSolo ? 0 : 1),
    [isVertical],
  );

  // Animation update handler
  const handleUpdate = useCallback(
    (newTile: number) => {
      // if (newTile % 2 === 1) return;

      const activeTile = document.getElementById(
        `spinner-item-${seat}-${newTile - 1}`,
      );

      const activeTileImage = document.getElementById(
        `spinner-item-${seat}-${newTile - 1}-image`,
      );

      const deactivateTile = document.getElementById(
        `spinner-item-${seat}-${newTile - 2}`,
      );

      const deactivateTileImage = document.getElementById(
        `spinner-item-${seat}-${newTile - 2}-image`,
      );

      if (newTile >= 3) {
        if (activeTile && activeTile.style && newTile < 42 + useVertical) {
          if (seat === 0 || isGoldenSpin || isSolo) {
            throttledPlaySound(SOUND_KEYS.BATTLES_CLICK);
          }

          activeTile.style.opacity = "1";
        }

        if (
          activeTileImage &&
          activeTileImage.style &&
          deactivateTileImage &&
          deactivateTile &&
          newTile < 42 + useVertical
        ) {
          activeTileImage.style.transform = "scale(1.25)";
          deactivateTileImage.style.transform = "scale(1)";
          deactivateTile.style.opacity = "0.3";
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [seat, isGoldenSpin],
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

      // requestAnimationFrame(handleUpdate);

      for (const timeoutId of timoutIds) {
        clearTimeout(timeoutId);
      }

      setTimeoutIds([]);

      if (spinnerRef.current) {
        spinnerRef.current.style.transition = `transform 0ms`;
        spinnerRef.current.style.transform = isVertical
          ? `translate3d(0, ${isMobile ? CONSTANTS.MOBILE_INITIAL_VERTICAL_POSITION : CONSTANTS.INITAL_VERTICAL_POSITION}px, 0)`
          : `translate3d(${isMobile ? CONSTANTS.MOBILE_INITIAL_HORIZONTAL_POSITION : CONSTANTS.INITAL_HORIZONTAL_POSITION}px, 0, 0)`;
      }

      const ITEM_HEIGHT = isMobile ? 56 : 150;
      const ITEM_WIDTH = 172;
      const ITEM_GAP = 12;

      // ROLL SPINNER TO ENDING POSITION
      const transform =
        (isVertical ? ITEM_HEIGHT + ITEM_GAP : ITEM_WIDTH + ITEM_GAP) *
          (CONSTANTS.NUMBER_OF_ITEMS - (isVertical ? 11 : 11)) -
        (!isVertical ? (isMobile ? 6125 : 4325) : isMobile ? 1603 : 3800);

      const timeoutId = setTimeout(() => {
        if (spinnerRef.current) {
          // +- 60
          const randomPositon = Math.random() * (ITEM_HEIGHT - ITEM_HEIGHT / 2);

          // +- 300
          const randomTime = Math.random() * 600 - 300;

          spinnerRef.current.style.transition = `transform ${currentDuration - 3000 - randomTime}ms cubic-bezier(0.25, 1, 0.5, 1)`;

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
                setTimeout(() => {
                  soundManager.play(SOUND_KEYS.GOLD_SPIN);
                }, 200);

                const goldenTimeoutId = setTimeout(() => {
                  setIsGoldenSpin(true);
                  currentDuration = currentDuration * 0.7;
                  runSpinnerAnimation(true);
                }, 3000);

                setTimeoutIds([...timoutIds, goldenTimeoutId]);
              } else {
                if (seat === 0 || goldenSpin || isSolo) {
                  soundManager.play(SOUND_KEYS.GOLD_BAG);
                  onFinish?.();

                  // setTimeout(() => {
                  //   if (isSolo && spinnerRef.current) {
                  //     // spinnerRef.current.style.transition = `transform 0ms`;
                  //     // spinnerRef.current.style.transform = ``;
                  //   }
                  // }, 3000);
                }

                setTimeoutIds([...timoutIds, timeoutId]);
              }

              const highlightTimeoutId = setTimeout(() => {
                if (!isSolo) {
                  setHighlightItem(false);
                }
              }, 2000);

              setTimeoutIds([...timoutIds, highlightTimeoutId]);

              return;
            }, 200);

            setTimeoutIds([...timoutIds, highlightTimeoutId]);
          }, currentDuration - 2000);

          setTimeoutIds([...timoutIds, correctingTimeoutId]);
        }
      }, 500);

      setTimeoutIds([...timoutIds, timeoutId]);
    };

    runSpinnerAnimation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentRound, winningItem, battle?.id, currentCase, seat]);

  return (
    <div
      className={cn(
        "relative grow-1 flex h-full items-center justify-center  max-md:h-48 w-full",
        className,
        isVertical ? "h-full w-full max-md:min-h-64" : "w-full h-80",
      )}
      ref={spinnerHolderRef}
    >
      {user?.seat !== 0 &&
        battle?.spin &&
        battle?.activeRound &&
        battle.state === "PLAYING" &&
        (battle?.mode === EBattleMode.GROUP ? (
          <Seperator className="absolute left-0 h-full w-7 max-md:hidden" />
        ) : battle?.playerMode === "TWO_V_TWO" ? (
          user?.seat === 2 && (
            <>
              <Versus
                className={cn("absolute left-0 h-full w-7 max-md:hidden")}
              />
              <VersusMobile
                className={cn(
                  "absolute -left-3.5 h-full w-7 hidden max-md:block top-1/2",
                )}
              />
            </>
          )
        ) : (
          <>
            <Versus
              className={cn("absolute left-0 h-full w-7 max-md:hidden")}
            />
            <VersusMobile
              className={cn(
                "absolute -left-3.5 h-full w-7 hidden max-md:block top-1/2",
              )}
            />
          </>
        ))}
      <div
        className={cn(
          "relative top-0 flex items-center size-full overflow-hidden",
          !isMobile && "mask-me",
        )}
      >
        {(user || isSolo) && !isEnded && currentCase && (
          <div
            className={cn(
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
                    key={`${item.id}-${index}`}
                    item={item}
                    highlightItem={highlightItem && index === 40}
                    index={index}
                    currentCase={currentCase}
                    seat={seat || 0}
                    onUpdate={() => handleUpdate(index)}
                  />
                ))
              : generatedItems.map((item, index) => (
                  <SpinnerItem
                    key={`${item.id}-${index}`}
                    item={item}
                    seat={seat || 0}
                    index={index}
                    highlightItem={highlightItem && index === 40}
                    currentCase={currentCase}
                    onUpdate={() => handleUpdate(index)}
                  />
                ))}
          </div>
        )}
        {/* <div className="absolute from-bg-secondary to-bg-secondary size-full bg-gradient-to-b via-transparent" /> */}
      </div>

      {isPreparing && !isSolo && battle && (
        <PreparingState
          id={battle.id}
          battle={battle}
          user={user}
          isSelf={isSelf}
          joinPrice={battle.joinCost}
          mode={battle.mode}
          playerMode={battle.playerMode}
          hasPlayers={hasPlayers}
        />
      )}
    </div>
  );
};
Spinner.displayName = "Spinner";

export default Spinner;
