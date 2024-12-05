import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

// import "@/app/battles/components/Tile/BattleTile.scss";
import { Cases } from "@/app/battles/components/cases";
import Loader from "@/app/battles/components/loader";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { EBattlePlayerMode } from "@/features/battles/constants";
import type { IBattleUser, ICaseBattle } from "@/features/battles/types";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";

const BattleTile = ({ battle }: IBattleTileProps) => {
  const { getServerTime } = useAppStore(
    useShallow((state) => ({ getServerTime: state.getServerTime })),
  );

  const [currentCrate, setCurrentCrate] = useState(0);
  const previousCrate = useRef(0);
  const users = battle.users.flat();

  const isRunning = battle && battle.timestampCreatedAt > getServerTime();

  const newSlots =
    battle.playerMode === EBattlePlayerMode.ONE_V_ONE_V_ONE
      ? 3
      : battle.playerMode === EBattlePlayerMode.ONE_V_ONE
        ? 2
        : battle.playerMode === EBattlePlayerMode.TWO_V_TWO ||
            battle.playerMode === EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE
          ? 4
          : 2;

  useEffect(() => {
    if (!battle || !battle.timestampCreatedAt) return;

    const totalCaseAmount = battle.cases.reduce(
      (acc, battleCase) => acc + (battleCase.amount ?? 1),
      0,
    );
    const spinDuration = 10000; // duration of each roll in milliseconds
    const totalDuration = totalCaseAmount * spinDuration;

    const interval = setInterval(() => {
      const elapsedTime = getServerTime() - battle.timestampCreatedAt * 1000;
      let crateCount = 0;
      let currentCrate = 0;

      for (let i = 0; i < battle.cases.length; i++) {
        const caseAmount = battle.cases[i].amount ?? 0;
        const caseDuration = caseAmount * spinDuration;

        if (elapsedTime < crateCount + caseDuration) {
          currentCrate = i;
          break;
        }

        crateCount += caseDuration;
      }

      if (elapsedTime >= totalDuration) {
        clearInterval(interval);
      } else if (currentCrate !== previousCrate.current) {
        setCurrentCrate(currentCrate);

        previousCrate.current = currentCrate;
      }
    }, 100);

    return () => clearInterval(interval);
  }, [battle, getServerTime]);

  const formatedUsers = useMemo(() => {
    const filledUsers = Array.from(
      { length: newSlots },
      (_, index) =>
        users.find((user) => user.seat === index) || {
          id: `empty-${index}`,
          seat: index,
        },
    ) as IBattleUser[];

    return filledUsers;
  }, [users, newSlots]);
  const showSnow = useMemo(() => Math.random() > 0.5, []);
  return (
    <div
      className={cn(
        "relative grid h-[120px] w-full grid-cols-3 items-center rounded-lg border border-gray-17 bg-dark-secondary px-6 max-md:h-auto max-md:grid-cols-1 max-md:px-2",
        battle.state === "FINISHED" && "opacity-50",
      )}
    >
      {/* Users */}
      <div className="flex h-full items-center justify-start gap-2 max-md:w-full max-md:scale-90 max-md:items-end max-md:justify-end max-md:pt-2">
        {showSnow && (
          <Image
            src="/assets/v2/xmas/snow-center.webp"
            alt="snow"
            width={200}
            height={30}
            className="pointer-events-none absolute -top-2 left-1/2 z-50 -translate-x-1/2"
          />
        )}

        {formatedUsers.map((user, index) => (
          <div
            className="flex items-center gap-2"
            key={`battle-${battle.id}-avatar-${index}`}
          >
            {index > 0 && battle.playerMode !== EBattlePlayerMode.TWO_V_TWO ? (
              <Icons.Battles className="w-3.5 text-primary" />
            ) : (
              index === 2 && <Icons.Battles className="w-3.5 text-primary" />
            )}
            {/* <div className={`scoped-avatar ${user && "avatar-border"}`}> */}
            <div className="flex size-10 items-center justify-center overflow-hidden rounded-md">
              {!user.id.includes("empty") ? (
                <Image
                  src={
                    user.avatar
                      ? user.avatar
                      : `/assets/v2/battle/bot-${index}.webp`
                  }
                  alt="Avatar"
                  className="rounded-md border border-gold-main"
                  width={40}
                  height={40}
                />
              ) : (
                <Loader type="list" />
              )}
            </div>
          </div>
        ))}
      </div>
      {/* Cases */}
      <div className="flex max-md:scale-90 max-md:justify-center">
        <Cases cases={battle.cases} selector currentRound={currentCrate} />
      </div>
      {/* Join & Price */}
      <div className="flex w-full items-center justify-end gap-10 max-md:scale-90 max-md:items-center max-md:justify-between">
        <div className="flex flex-col items-center gap-2 uppercase text-white/50 max-md:gap-0 max-md:pb-1">
          <span className="flex items-center justify-center gap-2 text-left font-semibold text-primary">
            {/* <ChipsIcon className=""/> */}
            <Icons.Coin className="size-4.5 text-primary" />
            <span>{commafy(battle.joinCost)}</span>
          </span>
          <span className="font-bold">join cost</span>
        </div>

        <Link href={`/battles/${battle.id}`}>
          <Button
            className="h-9 w-[114px]"
            variant={isRunning ? "secondary" : "default"}
            shadows={isRunning ? "gold" : "default"}
          >
            {isRunning ? "Join Battle" : "View Battle"}
          </Button>
        </Link>
      </div>
      {/* Mode TAG */}
      <div className="absolute left-3 top-3 flex items-center justify-center gap-2 text-xs capitalize text-white">
        <Icons.Battles className="size-3 text-primary" />
        {battle.mode.toLocaleLowerCase()}
      </div>
    </div>
  );
};

interface IBattleTileProps {
  battle: ICaseBattle;
}

export default BattleTile;
