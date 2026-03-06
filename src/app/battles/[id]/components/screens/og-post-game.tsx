"use client";

import { cva } from "class-variance-authority";
import { motion, useAnimation } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { getPlayerModeTileColor } from "@/app/battles/utils/color-utils";
import DisplayUser from "@/components/display-user";
import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { useAppStore } from "@/features/app/store";
import type { BattlePlayerMode } from "@/features/battles/constants";
import type { TieBreakerUserInterface } from "@/features/battles/types";
import { soundManager } from "@/features/sound/sound-manager";
import Arrow from "@/icons/arrow.svg";
import { cn } from "@/lib/utils";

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

      // Generate random sections with no adjacent same colors
      const sections: UserSection[] = [];
      let lastColor = "";
      const winnerUser = users.find((u) => u.id === winnerId);

      // Helper recursive function to find a user section not matching the last color
      const getRandomSectionWithNewColor = (
        lastColor: string,
      ): TieBreakerUserInterface => {
        if (users.length <= 1) return users[0]; // Fallback if only 1 user exists

        const randomIndex = Math.floor(Math.random() * users.length);
        const selected = users[randomIndex];
        const color = getPlayerModeTileColor(mode, selected.seat);

        // Check if all available users happen to have the same color mathematically
        const hasDifferentColorAvailable = users.some(
          (u) => getPlayerModeTileColor(mode, u.seat) !== lastColor,
        );

        if (color === lastColor && hasDifferentColorAvailable) {
          return getRandomSectionWithNewColor(lastColor);
        }
        return selected;
      };

      for (let i = 0; i < DUPLICATE_COUNT; i++) {
        // If this is the winner position, place the winner
        if (i === WINNER_POSITION && winnerUser) {
          const color = getPlayerModeTileColor(mode, winnerUser.seat);
          const chance =
            chances.find((c) => c.id === winnerUser.id)?.chance || 0;
          sections.push({
            id: winnerUser.id,
            user: winnerUser,
            width: Math.max((chance / 100) * viewportWidth, 100), // Minimum width for visibility
            isWinner: true,
            duplicateIndex: i,
          });

          lastColor = color;
          continue;
        }

        // Pick a random section avoiding consecutive matching colors
        const selectedSection = getRandomSectionWithNewColor(lastColor);
        const color = getPlayerModeTileColor(mode, selectedSection.seat);

        const chance =
          chances.find((c) => c.id === selectedSection.id)?.chance || 0;
        sections.push({
          id: selectedSection.id,
          user: selectedSection,
          width: Math.max((chance / 100) * viewportWidth, 100), // Minimum width for visibility
          isWinner: false,
          duplicateIndex: i,
        });

        lastColor = color;
      }

      return sections;
    },
    [users, userChances, isJackpot, mode, viewportWidth],
  );

  const runAnimation = useCallback(
    async (sections: UserSection[], winnerId: string) => {
      if (!tieHolderRef.current) return;

      const spinDuration = serverInfo?.caseTimings.POST_GAME_SPIN || 4000;
      const containerCenter = tieHolderRef.current.offsetWidth / 2;

      // Calculate total width of all sections
      let cumulativeWidth = 0;
      let winnerStart = 0;
      let winnerWidth = 0;

      for (const section of sections) {
        if (section.isWinner) {
          winnerStart = cumulativeWidth;
          winnerWidth = section.width;
          console.log(section);
        }
        cumulativeWidth += section.width;
      }

      const itemPosition = winnerStart + winnerWidth / 2;
      const exactPosition = itemPosition - containerCenter;

      tieControls.set({
        x: -120,
      });

      // Small delay
      await new Promise((resolve) => setTimeout(resolve, 300));

      // Main spin animation - long spin with overshoot
      await tieControls.start({
        x: -exactPosition - 10, // Small overshoot
        transition: {
          duration: spinDuration / 1000,
          ease: [0.1, 0, 0.25, 1],
        },
      });

      // Correction animation with spring physics
      await tieControls.start({
        x: -exactPosition,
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
    [serverInfo?.caseTimings.POST_GAME_SPIN, tieControls, viewportWidth],
  );

  useEffect(() => {
    if (!seed || !winningUser || users.length === 0) return;

    const sections = calculateUserSections(winningUser);
    setUserSections(sections);

    // Set winner color
    const winner = sections.find((s) => s.isWinner);
    if (winner) {
      const color = getPlayerModeTileColor(mode, winner.user.seat);
      setWinnerColor(color);
    }

    // Track which user is closest to the center and update arrow color
    if (!tieHolderRef.current) return;

    let lastArrowColor = "";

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
          closestSection = sections.find((s) => s.id === userId) || null;
        }
      });

      if (closestSection && arrowRef.current) {
        // @ts-ignore
        const color = getPlayerModeTileColor(mode, closestSection.user.seat);
        if (color !== lastArrowColor) {
          arrowRef.current.style.color = color;
          lastArrowColor = color;
          soundManager.play(SOUND_KEYS.BATTLES_CLICK);
        }
      }
    };

    monitorClosest();

    const intervalId = setInterval(monitorClosest, 1000 / 32);

    runAnimation(sections, winningUser);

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

      <div
        className="absolute inset-0 flex items-center overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(270deg, transparent 0%, #14171a 20%, #14171a 80%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(270deg, transparent 0%, #14171a 20%, #14171a 80%, transparent 100%)",
        }}
      >
        <motion.div
          animate={tieControls}
          className="absolute flex w-full items-center justify-start"
        >
          {userSections.map((section, idx) => {
            const color = getPlayerModeTileColor(mode, section.user.seat);

            return (
              <motion.div
                key={`${section.id}-${section.duplicateIndex}-${idx}`}
                data-user-section={idx}
                data-user-id={section.id}
                className={cn(
                  "flex items-center justify-center shrink-0 relative h-16",
                )}
                style={{
                  width: `${section.width}px`,
                  backgroundColor: color,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <div className="flex flex-col items-center justify-center gap-2">
                  <DisplayUser
                    user={section.user}
                    avatarSize={24}
                    avatarOnly={!displayWinner || !section.isWinner}
                    className="text-black!"
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.div>
  );
};
