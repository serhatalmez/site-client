import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import seedrandom from "seedrandom";

import type { IBattleUser } from "@/features/battles/types";
import { cn } from "@/lib/utils";

interface GameTieProps {
  users: IBattleUser[];
  winners: string[];
  seed: string;
}

const TILE_WIDTH = 48;
const TILE_GAP = 4;
const TILE_AMOUNT = 70;
const LANDING_TILE = 58;

export const GameTie: React.FC<GameTieProps> = ({ users, winners, seed }) => {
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
          "transform 4s cubic-bezier(0.25, 1, 0.5, 1)";
        tieRef.current.style.transform = `translateX(-${(TILE_WIDTH + TILE_GAP) * LANDING_TILE + randomOffset}px)`;

        setTimeout(() => {
          setDisplayWinner(true);
        }, 4400);
      }, 300);
    }
  };

  // Since we rendering only on isTie update we can use useEffect
  useEffect(() => {
    if (winners) {
      runAnimation();
    }
  }, [winners]);

  return (
    <div className="relative flex items-center justify-center w-full h-16 overflow-x-hidden main-padding bg-dark-secondary animate-accordion-up">
      <div
        className={cn("z-10 h-full w-px bg-white", displayWinner && "-z-0")}
      ></div>
      <div
        className="absolute left-1/2 flex -translate-x-[616px] items-center gap-1"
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
              className={cn(
                "size-12 rounded-md ",
                displayWinner &&
                  index === LANDING_TILE &&
                  "transition-all ease-in-out duration-300 scale-105 shadow-gold-glow border border-gold-main z-10",
              )}
              key={user.id + index}
            />
          ) : null,
        )}
      </div>
    </div>
  );
};
