"use client";

import { motion, useAnimationControls, useMotionValue } from "framer-motion";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import seedrandom from "seedrandom";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import { BattleSlots, EBattlePlayerMode } from "@/features/battles/constants";
import { useBattlesStore } from "@/features/battles/store";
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
import SoloCasePrompt from "./solo-case-prompt";
import { SpinnerHighlight } from "./spinner-highlight";
import { SpinnerItem } from "./spinner-item";
import { SpinnerSelector } from "./spinner-selector";
import { SpinnerUserDetails } from "./spinner-user-details";

// Constants moved to top level
const CONSTANTS = {
  ACTIVE_ITEMS: 15,
  GAP: 24,
  TOTAL_TICKETS: 100000,
  NUMBER_OF_ITEMS: 40,
  WINNING_TILE: 35,
  SOUND_THROTTLE: 60,
  GOLDEN_TRANSITION_DELAY: 3422,
  GOLDEN_SPIN_DELAY: 3480,
  INITIAL_X: -968,
  START_X: -768,
} as const;

// Separate types into their own interfaces
interface SpinnerProps {
  type: "BATTLE" | "SOLO";
  user?: IBattleUser;
  battle?: ICaseBattle;
  drops?: ICaseSkin[];
  seat: number;
  currentRound: number;
  className?: string;
  isEnded?: boolean;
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

const calculateTotalDistance = (rng: seedrandom.PRNG) =>
  (172 + CONSTANTS.GAP) * CONSTANTS.WINNING_TILE +
  86 +
  Math.floor(rng() * (172 + CONSTANTS.GAP / 2)) -
  (86 + CONSTANTS.GAP);

// Dummy item for gold moved to separate constant
const GOLD_DUMMY_ITEM: ICaseSkin = {
  odds: 0,
  ticketEnd: 0,
  ticketStart: 0,
  id: -1,
  name: "Gold",
  imageUrl: "https://cdn.csgold.bet/assets/v2/battle/golden_spin.webp",
  rarity: "rare",
  price: 0,
};

const Spinner: React.FC<SpinnerProps> = ({
  user,
  seat,
  battle,
  type,
  className,
  drops,
  isEnded = false,
}) => {
  const { playSound, me } = useAppStore(
    useShallow((state) => ({ playSound: state.playSound, me: state.me })),
  );

  const state = battle?.state || "PREPARING";

  const slots = BattleSlots[battle?.playerMode || EBattlePlayerMode.ONE_V_ONE];
  const [currentTile, setCurrentTile] = useState(0);
  const [lastSoundTime, setLastSoundTime] = useState(0);
  const controls = useAnimationControls();
  const [highlightItem, setHighlightItem] = useState(false);
  const [isGoldenSpin, setIsGoldenSpin] = useState(false);

  const x = useMotionValue(CONSTANTS.INITIAL_X);

  const currentRound = useBattlesStore(
    useShallow((state) => state.currentRound),
  );

  const currentCase = useMemo(() => {
    if (!battle?.cases) return null;

    const flatCases = battle.cases.reduce<ICase[]>((acc, caseItem) => {
      return acc.concat(Array(caseItem.amount || 1).fill(caseItem));
    }, []);

    return flatCases[currentRound] || null;
  }, [battle?.cases, currentRound]);

  const totalWon = useMemo(() => {
    if (!user || !drops) return 0;

    return drops.reduce((acc, drop) => acc + drop.price, 0);
  }, [drops, user]);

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
    if (!currentCase?.skins || currentRound < 0) return null;

    return (
      currentCase.skins.find(
        (skin) => skin.id === user?.drops?.[currentRound],
      ) || null
    );
  }, [currentCase?.skins, currentRound, user?.drops]);

  // Memoized items generation
  const generatedItems = useMemo(() => {
    if (!currentCase) return [];

    if (currentRound < 0) return [];
    if (!user) return [];
    if (!winningItem) return [];

    const seed = generateSeed(
      battle?.id || "",
      currentCase?.id.toString(),
      currentRound,
      seat,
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
    isSolo,
    seat,
    user,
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
      seat,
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
    [lastSoundTime, playSound],
  );

  // Animation update handler
  const handleUpdate = useCallback(
    ({ x: latest }: { x: number }) => {
      if (isEnded) return;
      const newTile = Math.floor(Math.abs(latest) / (172 + CONSTANTS.GAP));

      if (currentTile === newTile) return;

      if (seat === 0) {
        throttledPlaySound(SOUND_KEYS.BATTLES_CLICK);
      }

      if (newTile > CONSTANTS.ACTIVE_ITEMS) {
        setCurrentTile(newTile);
      }

      if (newTile >= 35) {
        playSound(SOUND_KEYS.BATTLES_CLICK);
      }
    },
    [currentTile, seat, throttledPlaySound, playSound],
  );

  // Run spin animation
  useEffect(() => {
    if (!winningItem) return;
    if (!currentCase) return;
    if (isEnded) return;
    setIsGoldenSpin(false);

    const runSpinnerAnimation = async () => {
      setHighlightItem(false);
      x.set(CONSTANTS.INITIAL_X);

      const seed = generateSeed(
        battle?.id || "",
        currentCase.id.toString(),
        currentRound,
        seat,
      );
      const rng = seedrandom(seed);
      const totalDistance = calculateTotalDistance(rng);

      await controls.start(
        {
          x: -totalDistance,
        },
        {
          duration: 9,
          ease: [0.2, 0.8, 0.36, 1],
        },
      );
      await controls.start(
        {
          x: -((172 + CONSTANTS.GAP) * CONSTANTS.WINNING_TILE + 86),
        },
        {
          duration: 0.2,
          ease: "easeIn",
        },
      );

      controls.stop();

      if (
        !isGoldenSpinEnabled ||
        !(winningItem.price >= currentCase.price! * 3)
      ) {
        playSound(SOUND_KEYS.GOLD_BAG);
        setHighlightItem(true);
        return;
      }

      playSound(SOUND_KEYS.GOLD_SPIN);

      if (winningItem && winningItem.price >= currentCase.price! * 3) {
        const runGoldenSpinnerAnimation = async () => {
          setIsGoldenSpin(true);
          setHighlightItem(false);
          x.set(CONSTANTS.INITIAL_X);

          const seed = generateSeed(
            battle?.id || "",
            currentCase.id.toString(),
            currentRound,
            seat,
          );
          const rng = seedrandom(seed);
          const totalDistance = calculateTotalDistance(rng);

          await controls.start(
            {
              x: -totalDistance,
            },
            {
              duration: 9,
              ease: [0.2, 0.8, 0.36, 1],
            },
          );
          await controls.start(
            {
              x: -((172 + CONSTANTS.GAP) * CONSTANTS.WINNING_TILE + 86),
            },
            {
              duration: 0.2,
              ease: "easeIn",
            },
          );

          controls.stop();
          setHighlightItem(true);
        };

        setTimeout(() => {
          runGoldenSpinnerAnimation();
        }, 2000);
      } else {
      }
    };

    runSpinnerAnimation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    currentRound,
    winningItem,
    battle?.id,
    currentCase,
    seat,
    controls,
    x,
    isGoldenSpinEnabled,
    playSound,
  ]);

  const totalWinnings = useMemo(() => {
    if (!user || !drops) return 0;

    return drops.reduce((total, drop, index) => {
      const isDropCountable = index < (isEnded ? drops.length : currentRound);
      return isDropCountable ? total + drop.price : total;
    }, 0);
  }, [currentRound, drops, isEnded, user]);

  return (
    <div
      className={twMerge(
        "grow-1 flex h-80 w-1/2 items-center justify-center overflow-hidden bg-dark-secondary max-md:h-48 max-md:w-full",
        className,
      )}
    >
      {type === "BATTLE" && (
        <SpinnerUserDetails
          user={user}
          amountWon={totalWinnings}
          seat={seat}
          playerMode={battle?.playerMode}
        />
      )}

      <SpinnerSelector isRunning={isRunning && !highlightItem} />

      <div className="mask-me relative flex size-full items-center">
        {user && !isEnded && currentCase && (
          <motion.div
            className="absolute left-1/2 flex h-full translate-x-[-1068px] items-center gap-6"
            onUpdate={handleUpdate}
            id={`spinner-tape-${seat}`}
            animate={controls}
            style={{ x }}
          >
            {isGoldenSpin
              ? generatedGoldenItems.map((item, index) => (
                  <SpinnerItem
                    key={`${item.id}-${index}`}
                    item={item}
                    index={index}
                    currentTile={currentTile}
                    highlightItem={highlightItem}
                    winningItem={winningItem}
                    winningTile={CONSTANTS.WINNING_TILE}
                    activateItems={CONSTANTS.ACTIVE_ITEMS}
                    currentCase={currentCase}
                    seat={seat}
                  />
                ))
              : generatedItems.map((item, index) => (
                  <SpinnerItem
                    key={`${item.id}-${index}`}
                    item={item}
                    index={index}
                    currentTile={currentTile}
                    highlightItem={highlightItem}
                    winningItem={winningItem}
                    winningTile={CONSTANTS.WINNING_TILE}
                    activateItems={CONSTANTS.ACTIVE_ITEMS}
                    currentCase={currentCase}
                    seat={seat}
                  />
                ))}
          </motion.div>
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

      {isSolo && (isPreparing || isEnded) && currentCase && (
        <SoloCasePrompt
          imageUrl={currentCase.imageUrl}
          name={currentCase.name}
        />
      )}

      <SpinnerHighlight
        user={user}
        state={state}
        isEnded={isEnded}
        totalWon={wonAmountPerPlayer}
        slots={slots}
        seat={seat}
        versus={battle?.playerMode}
      />
    </div>
  );
};

export default Spinner;
