"use client";

import { motion, useAnimate, useMotionValue } from "framer-motion";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import seedrandom from "seedrandom";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import { BattleSlots, EBattlePlayerMode } from "@/features/battles/constants";
import type {
  IBattleUser,
  ICase,
  ICaseBattle,
  ICaseSkin,
} from "@/features/battles/types";
import { SOUND_KEYS } from "@/features/sound/type";

import { generateItems, handleWinningAnimation } from "../../lib/spinner";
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
  winningItemIndex?: number;
  user?: IBattleUser;
  battle?: ICaseBattle;
  drops?: ICaseSkin[];
  seat: number;
  currentRound: number;
  amountWon?: (id: string) => number | undefined;
  className?: string;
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
  imageUrl: "/assets/v2/battle/golden_spin.webp",
  rarity: "rare",
  price: 0,
};

const Spinner: React.FC<SpinnerProps> = ({
  winningItemIndex,
  user,
  seat,
  battle,
  type,
  amountWon,
  className,
  drops,
}) => {
  const { playSound, me } = useAppStore(
    useShallow((state) => ({ playSound: state.playSound, me: state.me })),
  );

  const state = battle?.state || "PREPARING";

  const slots = BattleSlots[battle?.playerMode || EBattlePlayerMode.ONE_V_ONE];
  const [scope, animate] = useAnimate();
  const [currentTile, setCurrentTile] = useState(0);
  const [transitionGold, setTransitionGold] = useState(false);
  const [lastSoundTime, setLastSoundTime] = useState(0);

  const x = useMotionValue(CONSTANTS.INITIAL_X);

  const currentRound = useMemo(() => {
    return battle?.users[0].drops.length || 0;
  }, [battle?.users]);

  const currentCase = useMemo(() => {
    return battle?.cases[currentRound - 1] as ICase;
  }, [battle?.cases, currentRound]);

  const isPreparing = state === "PREPARING";
  const isSelf = battle?.createdBy === me?.id;
  const isSolo = type === "SOLO";
  const isGoldenSpinEnabled = battle?.isGoldenSpin;
  const isEnded = state === "ENDED";

  const winningItem = useMemo(() => {
    if (!winningItemIndex || !currentCase) return null;

    return currentCase.skins[winningItemIndex];
  }, [winningItemIndex, currentCase]);

  // Memoized items generation
  const generatedItems = useMemo(() => {
    if (currentRound === -1) return [];
    if (!user) return [];
    if (!winningItem) return [];

    const seed = generateSeed(
      battle?.id || "",
      currentCase.id.toString(),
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

  // Memoized golden items generation
  // // const generatedGoldenItems = useMemo(() => {
  // //   if (!currentCrate) return false;
  // //   if (!user) return false;
  // //   if (!winning_item) return false;

  // //   const seed = generateSeed(
  // //     battleId,
  // //     currentCrate.id.toString(),
  // //     currentRound,
  // //     seat,
  // //     isSolo,
  // //   );
  // //   return generateGoldenItems({ seed, winning_item, currentCrate });
  // // }, [battleId, currentCrate, currentRound, seat, user, winning_item, isSolo]);

  // Throttled sound playing
  const throttledPlaySound = useCallback(
    (soundKey: keyof typeof SOUND_KEYS) => {
      const now = Date.now();
      if (now - lastSoundTime >= CONSTANTS.SOUND_THROTTLE) {
        playSound(soundKey);
        setLastSoundTime(now);
      }
    },
    [lastSoundTime, playSound],
  );

  // Animation update handler
  const handleUpdate = useCallback(
    ({ x: latest }: { x: number }) => {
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

  // Calculate won amount
  const totalWon = useMemo(() => {
    if (!user || !drops) return 0;

    return drops.reduce((total, drop, index) => {
      const isDropCountable =
        index - 1 < (isEnded ? drops.length : currentRound);
      return isDropCountable ? total + drop.price : total;
    }, 0);
  }, [currentCase, drops, isEnded, user]);

  // Run spin animation
  useEffect(() => {
    if (!winningItem) return;

    const runSpinnerAnimation = async () => {
      x.set(CONSTANTS.INITIAL_X);

      const seed = generateSeed(
        battle?.id || "",
        currentCase.id.toString(),
        currentRound,
        seat,
      );
      const rng = seedrandom(seed);
      const totalDistance = calculateTotalDistance(rng);

      await animate(scope.current, { opacity: 0 }, { duration: 0.1 });
      await animate(
        scope.current,
        { x: CONSTANTS.START_X, opacity: 1 },
        { duration: 0.3 },
      );
      await animate(
        scope.current,
        { x: -totalDistance },
        { duration: 7, ease: [0.28, 0.75, 0.38, 0.99] },
      );
      await animate(
        scope.current,
        { x: -((172 + CONSTANTS.GAP) * CONSTANTS.WINNING_TILE + 86) },
        { duration: 0.2, ease: "easeIn" },
      );

      handleWinningAnimation({
        winningItem: winningItem as ICaseSkin,
        currentCasePrice: currentCase.price!,
        isGoldenSpinEnabled,
        setTransitionGold,
        playSound,
      });
    };

    runSpinnerAnimation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentRound]);

  return (
    <div
      className={twMerge(
        "grow-1 relative flex h-80 w-1/2 items-center justify-center overflow-hidden bg-dark-secondary max-md:h-32 max-md:w-full",
        className,
      )}
    >
      {type === "BATTLE" && (
        <SpinnerUserDetails
          user={user}
          totalWon={totalWon}
          seat={seat}
          playerMode={battle?.playerMode}
        />
      )}

      <SpinnerSelector
        isEnded={isEnded}
        isPreparing={isPreparing}
        seat={seat}
        playerMode={battle?.playerMode}
      />

      <div className="mask-me relative z-10 flex size-full items-center">
        {user && (
          <motion.div
            className="absolute left-1/2 flex h-full translate-x-[-1068px] items-center gap-6"
            onUpdate={handleUpdate}
            id={`spinner-tape-${seat}`}
            ref={scope}
            style={{ x }}
          >
            {generatedItems?.map((item, index) => (
              <SpinnerItem
                key={`${item.id}-${index}`}
                item={item}
                index={index}
                currentTile={currentTile}
                winningItem={winningItem}
                winningTile={CONSTANTS.WINNING_TILE}
                transitionGold={transitionGold}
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
        <GameEndState isEnded={isEnded} user={user} amountWon={amountWon} />
      )}

      {isSolo && (isPreparing || isEnded) && (
        <SoloCasePrompt
          imageUrl={currentCase.imageUrl}
          name={currentCase.name}
        />
      )}

      <SpinnerHighlight
        user={user}
        state={state}
        isEnded={isEnded}
        amountWon={amountWon}
        slots={slots}
        seat={seat}
        versus={battle?.playerMode}
      />
    </div>
  );
};

export default Spinner;
