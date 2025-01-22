"use client";

import Image from "next/image";
import Link from "next/link";
import { memo, useEffect, useMemo, useRef, useState } from "react";

import { Cases } from "@/app/battles/components/cases";
import Loader from "@/app/battles/components/loader";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useServerTime } from "@/features/app/hooks/useServerTime";
import { EBattlePlayerMode } from "@/features/battles/constants";
import type { IBattleUser, ICaseBattle } from "@/features/battles/types";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import { settings } from "@/utils/settings";

// Constants
const SPIN_DURATION = 10000; // duration of each roll in milliseconds
const UPDATE_INTERVAL = 100;

interface BattleUserProps {
  user: IBattleUser;
  battle: ICaseBattle;
  index: number;
  showDivider: boolean;
}

const BattleUser = memo(
  ({ user, battle, index, showDivider }: BattleUserProps) => (
    <div className="flex items-center gap-2">
      <div className="flex size-10 items-center justify-center overflow-hidden rounded-md bg-gray-main">
        {!user.id.includes("empty") ? (
          <Image
            src={
              user.avatar ||
              `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
            }
            alt="Avatar"
            className="rounded-md border border-gold-main"
            width={40}
            height={40}
          />
        ) : (
          <Link href={`/battles/${battle.id}`} className="size-10">
            <Loader type="list" />
          </Link>
        )}
      </div>
      {showDivider && battle.playerMode && (
        <Icons.Battles className="w-3.5 text-gold-main" />
      )}
    </div>
  ),
);

BattleUser.displayName = "BattleUser";

const BattleUsers = memo(
  ({
    battle,
    users,
    newSlots,
  }: {
    battle: ICaseBattle;
    users: IBattleUser[];
    newSlots: number;
  }) => {
    const showSnow = useMemo(() => Math.random() > 0.5, []);
    const formatedUsers = useMemo(() => {
      return Array.from(
        { length: newSlots },
        (_, index) =>
          users.find((user) => user.seat === index) || {
            id: `empty-${index}`,
            seat: index,
          },
      ) as IBattleUser[];
    }, [users, newSlots]);

    const showDivider = (
      index: number,
      playerType: EBattlePlayerMode,
      gameMode: string,
    ) => {
      console.log(playerType, gameMode);
      if (gameMode === "NORMAL") {
        if (playerType === EBattlePlayerMode.ONE_V_ONE) {
          return index === 0;
        }

        if (playerType === EBattlePlayerMode.ONE_V_ONE_V_ONE) {
          return index === 0 || index === 1;
        }

        if (playerType === EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE) {
          return index === 0 || index === 1 || index === 2;
        }

        if (playerType === EBattlePlayerMode.TWO_V_TWO) {
          console.log(index, "returning", index === 1);
          return index === 1;
        }
      }

      return false;
    };

    return (
      <div className="relative flex h-full items-center justify-start gap-2 overflow-hidden max-md:w-full max-md:scale-90 max-md:items-end max-md:justify-end max-md:pt-2">
        {settings.eventMode === "xmas" && (
          <>
            {showSnow && (
              <Image
                src="https://cdn.csgold.bet/assets/v2/xmas/snow-center.webp"
                alt="snow"
                width={200}
                height={30}
                className="pointer-events-none absolute -top-2 left-1/2 z-50 -translate-x-1/2"
              />
            )}
          </>
        )}
        {formatedUsers.map((user, index) => (
          <BattleUser
            key={`battle-${battle.id}-avatar-${index}`}
            user={user}
            battle={battle}
            index={index}
            showDivider={showDivider(index, battle.playerMode, battle.mode)}
          />
        ))}
      </div>
    );
  },
);

BattleUsers.displayName = "BattleUsers";

const BattleInfo = memo(
  ({ battle, isRunning }: { battle: ICaseBattle; isRunning: boolean }) => (
    <div className="z-0 flex w-full items-center justify-end gap-10 max-md:scale-90 max-md:items-center max-md:justify-between">
      <div className="flex flex-col items-center max-md:pb-1">
        <span className="flex items-center justify-center gap-1.5 text-left text-white">
          <Icons.Coin className="size-4" />
          {battle.isFunded ? (
            <span>Free</span>
          ) : (
            <span>{commafy(battle.joinCost)}</span>
          )}
        </span>
        <span className="text-foreground">Join Cost</span>
      </div>

      <Link href={`/battles/${battle.id}`}>
        <Button
          className="h-9 w-[114px]"
          variant={isRunning ? "secondary" : "default"}
        >
          {isRunning ? "Join Battle" : "View Battle"}
        </Button>
      </Link>
    </div>
  ),
);

BattleInfo.displayName = "BattleInfo";

const ModeTag = memo(({ mode }: { mode: string }) => (
  <div className="absolute left-1 top-1 flex min-w-10 items-center gap-1 rounded-md bg-gray-secondary px-2 py-1 text-center text-sm font-thin capitalize text-white shadow-inner-sm">
    <Icons.Battles className="size-3 text-gold-main" />
    {mode.toLowerCase()}
  </div>
));

ModeTag.displayName = "ModeTag";

const BattleTile = ({ battle }: { battle: ICaseBattle }) => {
  const getServerTime = useServerTime();
  const [currentCrate, setCurrentCrate] = useState(0);
  const previousCrate = useRef(0);

  const users = battle.users.flat();
  const isRunning = battle && battle.timestampCreatedAt > getServerTime();

  const newSlots = useMemo(() => {
    switch (battle.playerMode) {
      case EBattlePlayerMode.ONE_V_ONE_V_ONE:
        return 3;
      case EBattlePlayerMode.ONE_V_ONE:
        return 2;
      case EBattlePlayerMode.TWO_V_TWO:
      case EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE:
        return 4;
      default:
        return 2;
    }
  }, [battle.playerMode]);

  useEffect(() => {
    if (!battle?.timestampCreatedAt) return;

    const totalCaseAmount = battle.cases.reduce(
      (acc, battleCase) => acc + (battleCase.amount ?? 1),
      0,
    );
    const totalDuration = totalCaseAmount * SPIN_DURATION;

    const interval = setInterval(() => {
      const elapsedTime = getServerTime() - battle.timestampCreatedAt * 1000;
      let crateCount = 0;

      for (let i = 0; i < battle.cases.length; i++) {
        const caseAmount = battle.cases[i].amount ?? 0;
        const caseDuration = caseAmount * SPIN_DURATION;

        if (elapsedTime < crateCount + caseDuration) {
          if (i !== previousCrate.current) {
            setCurrentCrate(i);
            previousCrate.current = i;
          }
          break;
        }

        crateCount += caseDuration;
      }

      if (elapsedTime >= totalDuration) {
        clearInterval(interval);
      }
    }, UPDATE_INTERVAL);

    return () => clearInterval(interval);
  }, [battle, getServerTime]);

  return (
    <div
      className={cn(
        "relative grid h-[120px] w-full grid-cols-3 items-center rounded-lg shadow-inner-sm bg-dark-secondary px-6 max-md:h-auto max-md:grid-cols-1 max-md:px-2",
        battle.state === "FINISHED" && "",
      )}
    >
      <BattleUsers battle={battle} users={users} newSlots={newSlots} />

      <div className="flex max-md:scale-90 max-md:justify-center">
        <Cases cases={battle.cases} selector currentRound={currentCrate} />
      </div>

      <BattleInfo battle={battle} isRunning={isRunning} />
      <ModeTag mode={battle.mode} />
    </div>
  );
};

export default memo(BattleTile);
