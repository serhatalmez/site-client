"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import seedrandom from "seedrandom";

import { LevelArea } from "@/components/level-area";
import {
  BattleTeamColors,
  BattleTieShadows,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import type { DetailedBattleUserInterface } from "@/features/battles/types";
import Arrow from "@/icons/arrow.svg";
import DiceNoBorder from "@/icons/dice_no_border.svg";
import { cn } from "@/lib/utils";
import { formatName } from "@/utils/format-name";

interface PostGameSpinnerProps {
  users: DetailedBattleUserInterface[];
  winners: string[];
  mode: EBattlePlayerMode;
  seed: string | undefined;
}

const TILE_WIDTH = 96;
const TILE_GAP = 4;
const TILE_AMOUNT = 70;
const LANDING_TILE = 58;

export const GameTie: React.FC<PostGameSpinnerProps> = ({
  users,
  winners,
  mode,
  seed,
}) => {
  const tieRef = useRef<HTMLDivElement>(null);
  const [tieBreakerUsers, setTieBreakerUsers] = useState<
    DetailedBattleUserInterface[]
  >([]);
  const [winningUsers, setWinningUsers] = useState<
    DetailedBattleUserInterface[]
  >([]);
  const [displayWinner, setDisplayWinner] = useState(false);
  const intervalId = useRef<NodeJS.Timeout>(setTimeout(() => {}, 0));

  const hasPlayedRef = useRef(false);

  const winningUser = useMemo(() => {
    return users.find((user) => user.id === winners[0]);
  }, [winners, users]);

  const winningUserRef = useRef<DetailedBattleUserInterface | undefined>();

  useEffect(() => {
    if (winners.length > 0) {
      const filteredUsers = users.filter((user) => winners.includes(user.id));

      if (filteredUsers.length > 0) {
        setWinningUsers(filteredUsers);
        winningUserRef.current = users.find((user) => user.id === winners[0]);
      }
    }
  }, [winners, users]);

  useEffect(() => {
    if (!seed || tieBreakerUsers.length > 0 || winningUsers.length <= 0) return;

    const tiebreakerPlayers = generateTieBreakerUsers({
      seed: seed,
      finalWinners: winningUsers,
      users: users,
    });

    // console.log("users", tiebreakerPlayers, winningUsers, users);

    setTieBreakerUsers(tiebreakerPlayers);
  }, [seed, winningUsers, users, tieBreakerUsers]);

  const generateTieBreakerUsers = ({
    seed,
    finalWinners,
    users,
  }: {
    seed: string;
    finalWinners: DetailedBattleUserInterface[];
    users: DetailedBattleUserInterface[];
  }) => {
    const rng = seedrandom(seed);
    const tieBreakerUsersArray: DetailedBattleUserInterface[] = [];

    for (let i = 0; i < TILE_AMOUNT; i++) {
      const randomIndex = Math.floor(rng() * users.length);
      tieBreakerUsersArray.push(users[randomIndex]);
    }

    if (finalWinners && finalWinners.length > 0) {
      const winningUser = finalWinners[0];
      tieBreakerUsersArray[LANDING_TILE] = winningUser;
    }
    return tieBreakerUsersArray;
  };

  const runAnimation = () => {
    // console.log("running animation");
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
        }, 4200);
      }, 300);
    }
  };
  const hasSoundPlayedRef = useRef(false);

  useEffect(() => {
    if (hasSoundPlayedRef.current) return;
    hasSoundPlayedRef.current = true;
    // soundManager.play(SOUND_KEYS.SMALL_BASS_BOOM);
    // soundManager.play(SOUND_KEYS.BATTLE_POSTGAME_START);

    runAnimation();
    // const timeoutId = setTimeout(() => {
    //   if (intervalId.current) {
    //     clearInterval(intervalId.current);
    //     // soundManager.play(SOUND_KEYS.BATTLE_POSTGAME_WIN);
    //     // setTimeout(() => {
    //     // soundManager.play(SOUND_KEYS.WIN_HORN);
    //     // }, 1500);
    //   }
    // }, 4600);

    // return () => {
    //   clearTimeout(timeoutId);
    //   if (intervalId.current) {
    //     clearInterval(intervalId.current);
    //   }
    // };
  }, []);

  const playerModeToColor = (seat: number) => {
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
  };

  const playerModeToTieShadow = (seat: number) => {
    if (mode === EBattlePlayerMode.TWO_V_TWO) {
      switch (seat) {
        case 0:
          return BattleTieShadows[0];
        case 1:
          return BattleTieShadows[0];
        case 2:
          return BattleTieShadows[1];
        case 3:
          return BattleTieShadows[1];
      }
    } else {
      return BattleTieShadows[seat];
    }
  };

  // if (!winningUserRef.current) return null;

  return (
    <div className="absolute z-10 mt-4 flex size-full animate-accordion-up items-center justify-center overflow-hidden rounded px-2">
      <div
        className={cn(
          "absolute w-64 h-full opacity-20 rounded-full bg-yellow-1 blur-[128px]",
          displayWinner && "bg-green-1 !size-52 blur-[100px] opacity-40",
        )}
      />
      <div className="absolute flex h-full flex-col items-center justify-between gap-2 text-yellow-2">
        <Arrow className="size-7 rotate-90" />
        <Arrow className="size-7 -rotate-90" />
      </div>
      <div className="mask-me relative flex size-full items-center justify-center">
        <div
          className="absolute left-1/2 z-10 flex translate-x-[-616px] items-center gap-1"
          ref={tieRef}
        >
          {tieBreakerUsers.map((user, index) =>
            user ? (
              <Image
                src={
                  user.avatar ||
                  "https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg"
                }
                alt="Avatar"
                width={90}
                height={90}
                key={`user-${index}-${user.seat}-tiebreaker`}
                className={cn(
                  "size-24 rounded-full border transition-all duration-300 shadow-[0_5px_0]",
                  displayWinner && "opacity-50",
                  displayWinner &&
                    index === LANDING_TILE &&
                    "size-32 mb-8 mx-1 opacity-100 drop-shadow-[0_3px_48px_#71E42A]",
                  playerModeToColor(user.seat),
                  playerModeToTieShadow(user.seat),
                )}
              />
            ) : null,
          )}
        </div>
        {displayWinner && winningUser && (
          <div className="absolute flex size-full items-center justify-center transition-all duration-300 ease-in-out">
            <div className="mask-me absolute flex w-2/3 items-center justify-center">
              <DiceNoBorder className="h-auto w-full text-green-1 opacity-[0.10]" />
            </div>
            {/* <Image
              src="https://cdn.csgold.bet/assets/v2/battle/flare.webp"
              width={522}
              height={311}
              alt="flare"
              className="absolute opacity-50 mix-blend-lighten "
            /> */}

            <div className="absolute bottom-20 z-[9999] flex items-center gap-3 font-semibold text-white">
              <LevelArea
                level={winningUserRef.current?.currentLevel.Level || 0}
                rank={
                  winningUserRef.current?.role === "BOT"
                    ? "Gladiator"
                    : winningUserRef.current?.currentLevel.Tier
                }
                role={
                  winningUserRef.current?.role === "BOT"
                    ? "BOT"
                    : winningUserRef.current?.role
                }
                useRank
                size={"sm"}
              />
              {winningUserRef.current &&
                formatName(
                  winningUserRef.current.seat,
                  winningUserRef.current.id,
                  winningUserRef.current.username,
                )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
