"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import seedrandom from "seedrandom";
import { useShallow } from "zustand/react/shallow";

import { getPlayerModeTileColor } from "@/app/battles/utils/color-utils";
import { useAppStore } from "@/features/app/store";
import type { EBattlePlayerMode } from "@/features/battles/constants";
import type { TieBreakerUserInterface } from "@/features/battles/types";
import Arrow from "@/icons/arrow.svg";
import { cn } from "@/lib/utils";

import TieBreakerUser from "./tie-breaker-user";

interface PostGameSpinnerProps {
  users: TieBreakerUserInterface[];
  winners: string[];
  mode: EBattlePlayerMode;
  seed: string | undefined;
  userChances?: { id: string; chance: number }[];
  isJackpot?: boolean;
  onComplete?: () => void;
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
  onComplete,
}) => {
  const { serverInfo } = useAppStore(
    useShallow((state) => ({
      serverInfo: state.serverInfo,
    })),
  );

  const tieRef = useRef<HTMLDivElement>(null);
  const tieHolderRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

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
    (middlePos: number) => {
      if (tieRef.current) {
        tieRef.current.style.transition = "transform 0ms";
        tieRef.current.style.transform = `translateX(-${(TILE_WIDTH + TILE_GAP) * 11}px)`;

        setTimeout(() => {
          const rngOffset = seedrandom(seed);
          const randomOffset = Math.floor(rngOffset() * TILE_WIDTH);

          if (!tieRef.current) return;
          tieRef.current.style.transition = `transform ${serverInfo?.caseTimings.POST_GAME_SPIN}ms cubic-bezier(0.22, 0.61, 0.36, 1.0)`;
          tieRef.current.style.transform = `translateX(-${(TILE_WIDTH + TILE_GAP) * LANDING_TILE + randomOffset}px)`;

          setTimeout(
            () => {
              tieRef.current!.style.transition = `transform 300ms cubic-bezier(0.22, 0.61, 0.36, 1.0)`;

              tieRef.current!.style.transform = `translateX(-${middlePos}px)`;

              setTimeout(() => {
                setDisplayWinner(true);
              }, 500);
            },
            (serverInfo?.caseTimings?.POST_GAME_SPIN || 4000) + 250,
          );
        }, 300);
      }
    },
    [seed, serverInfo?.caseTimings.POST_GAME_SPIN],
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

    // Start monitoring after a delay to ensure state is updated
    if (!tieRef.current) return;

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
        // Signal completion back to parent after spin window + delay
        if (onComplete) {
          setTimeout(() => {
            onComplete();
          }, serverInfo?.caseTimings?.POST_GAME_DELAY || 1500);
        }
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
    serverInfo?.caseTimings?.POST_GAME_DELAY,
    onComplete,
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
    <div
      className="absolute z-10 flex size-full animate-fade-in-up items-center justify-center overflow-hidden"
      ref={tieHolderRef}
    >
      <div
        className={
          "absolute top-0 flex h-full flex-col items-center justify-center gap-24"
        }
        ref={arrowRef}
      >
        <Arrow className="size-6 rotate-90" />
        <Arrow className="size-6 -rotate-90" />
      </div>

      {displayWinner && (
        <div
          className="absolute left-1/2 top-[750px] z-0 h-[900px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-[256px]"
          style={{
            background: `${arrowRef.current?.style.color || "white"}`,
          }}
        />
      )}

      <div
        className={cn(
          "absolute z-10 flex translate-x-[-616px] items-center justify-center left-1/2",
        )}
        ref={tieRef}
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
      </div>
    </div>
  );
};
