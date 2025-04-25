"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import seedrandom from "seedrandom";

import {
  BattleTeamColors,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import type { IBattleUser } from "@/features/battles/types";
import Arrow from "@/icons/arrow.svg";
import DiceNoBorder from "@/icons/dice_no_border.svg";
import { cn } from "@/lib/utils";
import { formatName } from "@/utils/format-name";

interface GameTieProps {
  users: IBattleUser[];
  winners: string[];
  mode: EBattlePlayerMode;
  seed: string;
}

const TILE_WIDTH = 96;
const TILE_GAP = 4;
const TILE_AMOUNT = 70;
const LANDING_TILE = 58;

export const GameTie: React.FC<GameTieProps> = ({
  users,
  winners,
  mode,
  seed,
}) => {
  const tieRef = useRef<HTMLDivElement>(null);
  const [displayWinner, setDisplayWinner] = useState(false);

  const winningUser = useMemo(() => {
    return users.find((user) => user.id === winners[0]);
  }, [winners, users]);

  const generateTieBreakerUsers = () => {
    const rng = seedrandom(seed); // You can change the seed to any string you like
    const tieBreakerUsers = [];

    for (let i = 0; i < TILE_AMOUNT; i++) {
      const randomIndex = Math.floor(rng() * users.length);
      tieBreakerUsers.push(users[randomIndex]);
    }

    tieBreakerUsers[LANDING_TILE] = winningUser;

    return tieBreakerUsers;
  };

  const runAnimation = () => {
    if (tieRef.current) {
      tieRef.current.style.transition = "transform 0ms";
      tieRef.current.style.transform = `translateX(-${(TILE_WIDTH + TILE_GAP) * 11}px)`;

      setTimeout(() => {
        const rngOffset = seedrandom(seed);
        const randomOffset = Math.floor(rngOffset() * TILE_WIDTH);

        if (!tieRef.current) return;
        tieRef.current.style.transition =
          "transform 4000ms cubic-bezier(0.22, 0.61, 0.36, 1.0)";
        tieRef.current.style.transform = `translateX(-${(TILE_WIDTH + TILE_GAP) * LANDING_TILE + randomOffset}px)`;

        setTimeout(() => {
          setDisplayWinner(true);
          if (!tieRef.current) return;
          tieRef.current.style.transition = "transform 0.3s ease-in-out";
          tieRef.current.style.transform = `translateX(-${(TILE_WIDTH + TILE_GAP) * LANDING_TILE + 65}px)`;
        }, 4600);
      }, 300);
    }
  };

  // Since we rendering only on isTie update we can use useEffect
  useEffect(() => {
    if (winners) {
      runAnimation();
    }
  }, [winners]);

  const playerModeToColor = useCallback(
    (seat: number) => {
      if (mode === EBattlePlayerMode.TWO_V_TWO) {
        switch (seat) {
          case 0:
            return BattleTeamColors[0];
          case 1:
            return BattleTeamColors[0];
          case 2:
            return BattleTeamColors[1];
          case 3:
            return BattleTeamColors[1];
        }
      } else {
        return BattleTeamColors[seat];
      }
    },
    [mode],
  );

  return (
    <div className="relative flex size-full animate-accordion-up items-center justify-center overflow-hidden bg-dark-1">
      <div
        className={cn(
          "absolute w-64 h-32 opacity-50 bg-yellow-1 blur-3xl",
          displayWinner && "bg-green-1 blur-[100px] opacity-100 ",
        )}
      ></div>
      <div className="absolute flex h-64 flex-col items-center justify-between gap-2 text-yellow-2">
        <Arrow className="size-7 rotate-90" />
        <Arrow className="size-7 -rotate-90" />
      </div>
      <div className="mask-me relative flex size-full items-center justify-center">
        <div
          className="absolute left-1/2 z-10 flex -translate-x-[616px] items-center gap-1"
          ref={tieRef}
        >
          {generateTieBreakerUsers().map((user, index) =>
            user ? (
              <Image
                src={
                  user.avatar ||
                  "https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg"
                }
                alt="Avatar"
                width={48}
                height={48}
                key={`user-${index}-${user.seat}-tiebreaker`}
                className={cn(
                  "size-24 rounded-md border transition-all duration-300 shadow-[0_5px_0]",
                  displayWinner && "opacity-50",
                  displayWinner &&
                    index === LANDING_TILE &&
                    "size-32 mb-8 mx-1 opacity-100",
                  playerModeToColor(user.seat),
                )}
              />
            ) : null,
          )}
        </div>
        {displayWinner && winningUser && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute flex size-full items-center justify-center"
          >
            <div className="mask-me absolute flex w-2/3 items-center justify-center">
              <DiceNoBorder className="h-auto w-full text-green-1 opacity-[0.03]" />
            </div>
            <Image
              src="https://cdn.csgold.bet/assets/v2/battle/flare.webp"
              width={522}
              height={311}
              alt="flare"
              className="absolute opacity-50 mix-blend-lighten "
            />

            <div className="absolute bottom-20 font-semibold text-white">
              {formatName(
                winningUser.seat,
                winningUser.id,
                winningUser.displayName,
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
