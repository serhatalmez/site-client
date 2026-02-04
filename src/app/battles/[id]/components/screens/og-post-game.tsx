"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import seedrandom from "seedrandom";
import { useShallow } from "zustand/react/shallow";

import { getPlayerModeTileColor } from "@/app/battles/utils/color-utils";
import { useAppStore } from "@/features/app/store";
import type { BattlePlayerMode } from "@/features/battles/constants";
import type { TieBreakerUserInterface } from "@/features/battles/types";
import Arrow from "@/icons/arrow.svg";
import { cn } from "@/lib/utils";

import TieBreakerUser from "./tie-breaker-user";

interface PostGameSpinnerProps {
  users: TieBreakerUserInterface[];
  winners: string[];
  mode: BattlePlayerMode;
  seed: string | undefined;
  userChances?: { id: string; chance: number }[];
  isJackpot?: boolean;
}

export const LANDING_TILE = 58;
export const TILE_WIDTH = 120;
const TILE_GAP = 0;
const TILE_AMOUNT = 70;

export const GameTie: React.FC<PostGameSpinnerProps> = ({
  users,
  winners,
  mode,
  seed,
  userChances = [],
  isJackpot = false,
}) => {
  const { serverInfo } = useAppStore(
    useShallow((state) => ({
      serverInfo: state.serverInfo,
    })),
  );

  const tieHolderRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tieControls = useAnimation();
  const winnerGlowControls = useAnimation();

  const [tieBreakerUsers, setTieBreakerUsers] = useState<
    TieBreakerUserInterface[]
  >([]);

  const [winningUser, setWinningUser] = useState<string>();
  const [displayWinner, setDisplayWinner] = useState(false);

  useEffect(() => {
    if (winners.length > 0) {
      const winnerId = winners[0];
      setWinningUser(winnerId);
    }
  }, [winners, users]);

  const runAnimation = useCallback(
    async (middlePos: number) => {
      const rngOffset = seedrandom(seed);
      const randomOffset = Math.floor(rngOffset() * TILE_WIDTH);
      const spinDuration = serverInfo?.caseTimings.POST_GAME_SPIN || 4000;

      // Initial position with blur/brightness effect
      await tieControls.set({
        x: -(TILE_WIDTH + TILE_GAP) * 11,
        filter: "blur(0px) brightness(1)",
      });

      // Small delay
      await new Promise((resolve) => setTimeout(resolve, 300));

      // Add initial blur during startup
      await tieControls.start({
        filter: "blur(1px) brightness(1.2)",
        transition: {
          duration: 0.2,
          ease: "easeOut",
        },
      });

      // Main spin animation with sophisticated easing
      await tieControls.start({
        x: -((TILE_WIDTH + TILE_GAP) * LANDING_TILE + randomOffset),
        filter: "blur(0px) brightness(1)",
        transition: {
          duration: spinDuration / 1000,
          ease: [0.1, -0.1, 0.25, 1], // Same as unified spinner
        },
      });

      // Correction animation with spring physics
      await tieControls.start({
        x: -middlePos,
        transition: {
          type: "spring",
          stiffness: 350,
          damping: 20,
          mass: 1,
          delay: 0.1,
        },
      });

      // Show winner with delay
      setTimeout(() => {
        setDisplayWinner(true);

        // Trigger winner glow animation
        winnerGlowControls.start({
          opacity: 0.5,
          scale: 1,
          filter: "blur(0px) brightness(1.3)",
          transition: {
            duration: 0.6,
            ease: [0.08, 0.82, 0.17, 1], // Same as unified spinner display items
          },
        });
      }, 150);
    },
    [
      seed,
      serverInfo?.caseTimings.POST_GAME_SPIN,
      tieControls,
      winnerGlowControls,
    ],
  );

  useEffect(() => {
    if (!seed || tieBreakerUsers.length > 0 || !winningUser) return;

    const { tiebreakerPlayers, middlePos } = generateTieBreakerUsers({
      seed: seed,
      winner: winningUser,
      users: users as TieBreakerUserInterface[],
      userChances: isJackpot
        ? userChances
        : users.map((user) => ({
            id: user.id,
            chance: 100 / users.length,
          })),
    });

    setTieBreakerUsers(tiebreakerPlayers);

    runAnimation(middlePos);

    const monitorClosest = (tieBreakerUsers: TieBreakerUserInterface[]) => {
      if (!tieHolderRef.current || tieBreakerUsers.length === 0) return;
      const marker = tieHolderRef.current;
      const markerRect = marker.getBoundingClientRect();
      const markerCenter = markerRect.left + markerRect.width / 2;

      itemRefs.current.forEach((ref, index) => {
        if (!ref || !tieBreakerUsers[index]) return;
        const rect = ref.getBoundingClientRect();
        const user = tieBreakerUsers[index];

        const itemCenter = rect.left + rect.width / 2;
        const distance = Math.abs(itemCenter - markerCenter);
        const shouldScale = distance < (TILE_WIDTH * user.repeatCount!) / 2;

        if (shouldScale) {
          if (user) {
            const color = getPlayerModeTileColor(mode, user.seat);
            if (arrowRef.current) {
              arrowRef.current.style.color = color;
            }
          }
        }
      });
    };

    monitorClosest(tiebreakerPlayers);

    const intervalId = setInterval(() => {
      monitorClosest(tiebreakerPlayers);
    }, 1000 / 32);

    setTimeout(
      () => {
        clearInterval(intervalId);
      },
      (serverInfo?.caseTimings?.POST_GAME_SPIN || 4000) + 1000,
    );
  }, [
    seed,
    winningUser,
    users,
    tieBreakerUsers,
    isJackpot,
    userChances,
    runAnimation,
    mode,
    serverInfo?.caseTimings?.POST_GAME_SPIN,
  ]);

  const generateTieBreakerUsers = ({
    seed,
    winner,
    users,
    userChances,
  }: {
    seed: string;
    winner: string;
    users: TieBreakerUserInterface[];
    userChances: { id: string; chance: number }[];
  }) => {
    const rng = seedrandom(seed);
    const tieBreakerUsersArray: TieBreakerUserInterface[] = [];

    // Build a weighted array of users based on userChances
    // GENERATED BY AI, IDK REALLY ANYTHING ABOUT THIS XD
    const weightedUsers: TieBreakerUserInterface[] = [];
    users.forEach((user) => {
      const chanceObj = userChances.find((uc) => uc.id === user.id);
      const chance = chanceObj ? chanceObj.chance : 0;
      for (let i = 0; i < Math.round(chance); i++) {
        weightedUsers.push(user);
      }
    });

    for (let i = 0; i < TILE_AMOUNT; i++) {
      if (weightedUsers.length > 0) {
        const randomIndex = Math.floor(rng() * weightedUsers.length);
        tieBreakerUsersArray.push(weightedUsers[randomIndex]);
      } else {
        const randomIndex = Math.floor(rng() * users.length);
        tieBreakerUsersArray.push(users[randomIndex]);
      }
    }

    if (winner) {
      tieBreakerUsersArray[LANDING_TILE] = users.find(
        (user) => user.id === winner,
      )!;
      tieBreakerUsersArray[LANDING_TILE].isWinner = true;
    }

    const processedArray: TieBreakerUserInterface[] = [];

    let i = 0;
    let pos = 0;
    let middlePos = 0;

    const landingPos = (TILE_WIDTH + TILE_GAP) * LANDING_TILE;

    while (i < tieBreakerUsersArray.length) {
      const currentUser = { ...tieBreakerUsersArray[i] };
      let repeatCount = 1;

      // Count consecutive same users
      while (
        i + repeatCount < tieBreakerUsersArray.length &&
        tieBreakerUsersArray[i + repeatCount].id === currentUser.id
      ) {
        if (tieBreakerUsersArray[i + repeatCount].isWinner) {
          currentUser.isWinner = true;
        }
        repeatCount++;
      }

      currentUser.isWinner = false;

      if (
        landingPos >= pos &&
        landingPos < pos + repeatCount * (TILE_WIDTH + TILE_GAP)
      ) {
        middlePos = pos + (repeatCount * (TILE_WIDTH + TILE_GAP)) / 2;

        currentUser.isWinner = true;
      }

      if (repeatCount > 1) {
        currentUser.repeatCount = repeatCount;
      }

      pos += repeatCount * (TILE_WIDTH + TILE_GAP);

      processedArray.push(currentUser);
      i += repeatCount;
    }

    return { tiebreakerPlayers: processedArray, middlePos };
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
      animate={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}
      transition={{
        duration: 0.6,
        ease: [0.08, 0.82, 0.17, 1],
      }}
      className="absolute z-10 flex size-full items-center justify-center overflow-hidden"
      ref={tieHolderRef}
    >
      <motion.div
        className={
          "absolute top-0 flex h-full flex-col items-center justify-center gap-24"
        }
        ref={arrowRef}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{
          scale: 1,
          opacity: 1,
        }}
        transition={{
          duration: 0.4,
          delay: 0.2,
          ease: [0.08, 0.82, 0.17, 1],
        }}
      >
        <Arrow className="size-6 -rotate-180" />
        <Arrow className="size-6" />
      </motion.div>
      {displayWinner && (
        <motion.div
          initial={{
            opacity: 0,
            scale: 0,
            filter: "blur(8px) brightness(0.5)",
          }}
          animate={winnerGlowControls}
          className="absolute left-1/2 top-[750px] z-0 h-[900px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[256px]"
          style={{
            background: `${arrowRef.current?.style.color || "white"}`,
          }}
        />
      )}
      <motion.div
        animate={tieControls}
        initial={{ filter: "blur(0px) brightness(1)" }}
        className={cn(
          "absolute flex items-center justify-center left-1/2",
          displayWinner ? "translate-x-[-50%]" : "translate-x-[-616px]"
        )}
      >
        {tieBreakerUsers.map((user, index) => (
          <TieBreakerUser
            key={`user-${index}-${user.seat}-tie-breaker`}
            ref={(el) => {
              if (el) itemRefs.current[index] = el;
            }}
            user={user}
            mode={mode}
            displayWinner={displayWinner}
          />
        ))}
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className={cn("absolute inset-0 pointer-events-none size-full")}
        style={{
          backgroundImage:
            "linear-gradient(to right, #161B20, transparent 20%, transparent 80%, #161B20)",
        }}
      />
    </motion.div>
  );
};
