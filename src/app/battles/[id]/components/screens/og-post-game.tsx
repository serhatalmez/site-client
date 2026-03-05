"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { useShallow } from "zustand/react/shallow";
import { cva } from "class-variance-authority";

import { getPlayerModeTileColor } from "@/app/battles/utils/color-utils";
import { useAppStore } from "@/features/app/store";
import type { BattlePlayerMode } from "@/features/battles/constants";
import type { TieBreakerUserInterface } from "@/features/battles/types";
import Arrow from "@/icons/arrow.svg";
import { cn } from "@/lib/utils";
import DisplayUser from "@/components/display-user";

interface PostGameSpinnerProps {
  users: TieBreakerUserInterface[];
  winners: string[];
  mode: BattlePlayerMode;
  seed: string | undefined;
  userChances?: { id: string; chance: number }[];
  isJackpot?: boolean;
}

interface UserSection {
  id: string;
  user: TieBreakerUserInterface;
  width: number;
  isWinner: boolean;
  duplicateIndex: number;
}

const VIEWPORT_WIDTH = 1400;
const DUPLICATE_COUNT = 50;
const WINNER_POSITION = 35; // 0-based index for 36th item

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
  const tieControls = useAnimation();

  const [userSections, setUserSections] = useState<UserSection[]>([]);
  const [winningUser, setWinningUser] = useState<string>();
  const [displayWinner, setDisplayWinner] = useState(false);
  const [winnerColor, setWinnerColor] = useState<string>("white");
  const [viewportWidth, setViewportWidth] = useState<number>(VIEWPORT_WIDTH);

  useEffect(() => {
    if (winners.length > 0) {
      setWinningUser(winners[0]);
    }
  }, [winners]);

  // Measure viewport width from container
  useEffect(() => {
    if (tieHolderRef.current) {
      const width = tieHolderRef.current.getBoundingClientRect().width;
      setViewportWidth(width);
    }
  }, []);

  const calculateUserSections = useCallback(
    (winnerId: string) => {
      const chances = isJackpot
        ? userChances
        : users.map((user) => ({
            id: user.id,
            chance: 100 / users.length,
          }));

      const baseSections: UserSection[] = users.map((user) => ({
        id: user.id,
        user,
        width: chances.find((c) => c.id === user.id)?.chance || 0,
        isWinner: false,
        duplicateIndex: 0,
      }));

      // Generate random sections with no adjacent same colors
      const randomSections: UserSection[] = [];
      let lastColor = "";
      const winnerUser = users.find((u) => u.id === winnerId);

      for (let i = 0; i < DUPLICATE_COUNT; i++) {
        // If this is the winner position, place the winner
        if (i === WINNER_POSITION && winnerUser) {
          const winnerSection = baseSections.find(
            (s) => s.user.id === winnerId,
          );

          if (winnerSection) {
            randomSections.push({
              ...winnerSection,
              duplicateIndex: i,
              isWinner: true,
            });
            lastColor = getPlayerModeTileColor(mode, winnerSection.user.seat);
          }

          continue;
        }

        // Get available users that don't have the same color as the last one
        const availableSections = baseSections.filter((section) => {
          const color = getPlayerModeTileColor(mode, section.user.seat);
          return color !== lastColor;
        });

        if (availableSections.length === 0) break;

        // Pick a random section from available ones
        const randomIndex = Math.floor(
          Math.random() * availableSections.length,
        );
        const selectedSection = availableSections[randomIndex];
        const color = getPlayerModeTileColor(mode, selectedSection.user.seat);

        randomSections.push({
          ...selectedSection,
          duplicateIndex: i,
          isWinner: false,
        });

        lastColor = color;
      }

      return { sections: randomSections, baseSections };
    },
    [users, userChances, isJackpot, mode, viewportWidth],
  );

  const runAnimation = useCallback(
    async (
      duplicatedSections: UserSection[],
      baseSections: UserSection[],
      winnerId: string,
    ) => {
      const spinDuration = serverInfo?.caseTimings.POST_GAME_SPIN || 4000;

      // Calculate total width of all sections
      let totalWidth = 0;
      let cumulativeWidth = 0;
      let winnerStart = 0;
      let winnerWidth = 0;

      for (const section of duplicatedSections) {
        const sectionPixelWidth = (section.width / 100) * viewportWidth;
        if (section.isWinner) {
          winnerStart = cumulativeWidth;
          winnerWidth = sectionPixelWidth;
        }
        cumulativeWidth += sectionPixelWidth;
        totalWidth = cumulativeWidth;
      }

      // Center the winner in the viewport (half of viewportWidth)
      const viewportCenter = viewportWidth / 2;
      const targetPos = -(winnerStart + winnerWidth / 2 + viewportCenter);

      await tieControls.set({
        x: 0,
      });

      // Small delay
      await new Promise((resolve) => setTimeout(resolve, 300));

      // Main spin animation - long spin with overshoot
      await tieControls.start({
        x: targetPos + 10, // Smaller overshoot for precise landing
        filter: "blur(0px) brightness(1)",
        transition: {
          duration: spinDuration / 1000,
          ease: [0.1, -0.1, 0.25, 1],
        },
      });

      // Correction animation with spring physics
      await tieControls.start({
        x: targetPos,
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
      }, 150);
    },
    [serverInfo?.caseTimings.POST_GAME_SPIN, tieControls, , viewportWidth],
  );

  useEffect(() => {
    if (!seed || !winningUser || users.length === 0) return;

    const { sections: duplicatedSections, baseSections } =
      calculateUserSections(winningUser);
    setUserSections(duplicatedSections);

    // Set winner color
    const winner = duplicatedSections.find((s) => s.isWinner);
    if (winner) {
      const color = getPlayerModeTileColor(mode, winner.user.seat);
      setWinnerColor(color);
    }

    // Track which user is closest to the center and update arrow color
    if (!tieHolderRef.current) return;

    const monitorClosest = () => {
      if (!tieHolderRef.current) return;

      const marker = tieHolderRef.current;
      const markerRect = marker.getBoundingClientRect();
      const markerCenter = markerRect.left + markerRect.width / 2;

      let closestSection: UserSection | null = null;
      let closestDistance = Infinity;

      const sectionElements = tieHolderRef.current.querySelectorAll(
        "[data-user-section]",
      );

      sectionElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const itemCenter = rect.left + rect.width / 2;
        const distance = Math.abs(itemCenter - markerCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          const userId = el.getAttribute("data-user-id");
          closestSection =
            duplicatedSections.find((s) => s.id === userId) || null;
        }
      });

      if (closestSection && arrowRef.current) {
        // @ts-ignore
        const color = getPlayerModeTileColor(mode, closestSection.user.seat);
        arrowRef.current.style.color = color;
      }
    };

    monitorClosest();

    const intervalId = setInterval(monitorClosest, 1000 / 32);

    runAnimation(duplicatedSections, baseSections, winningUser);

    return () => {
      clearInterval(intervalId);
    };
  }, [seed, winningUser, users, calculateUserSections, runAnimation, mode]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: 1,
        y: 0,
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
      {/* {displayWinner && (
        <motion.div
          initial={{
            opacity: 0,
            scale: 0,
            filter: "blur(8px) brightness(0.5)",
          }}
          animate={winnerGlowControls}
          className="absolute left-1/2 top-[750px] z-0 h-[900px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[256px]"
          style={{
            background: winnerColor,
          }}
        />
      )} */}
      <motion.div animate={tieControls} className="absolute flex w-full">
        {userSections.map((section, idx) => {
          const pixelWidth = (section.width / 100) * VIEWPORT_WIDTH;
          const color = getPlayerModeTileColor(mode, section.user.seat);

          return (
            <motion.div
              key={`${section.id}-${section.duplicateIndex}-${idx}`}
              data-user-section
              data-user-id={section.id}
              className="flex items-center justify-center shrink-0 relative h-16"
              style={{
                width: `${pixelWidth}px`,
                backgroundColor: color,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {/* <div className="flex flex-col items-center justify-center gap-2">
                <DisplayUser
                  user={section.user}
                  avatarSize={48}
                  avatarOnly={pixelWidth < 120}
                  chatBadge
                />
                {pixelWidth >= 120 && (
                  <div className="text-center text-xs text-white font-semibold">
                    {section.width.toFixed(1)}% 
                  </div>
                )}
              </div> */}
              {section.isWinner && "(Winner)"}
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
};
