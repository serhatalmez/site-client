import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

// import "@/app/battles/components/Tile/BattleTile.scss";
import { Cases } from "@/app/battles/components/Cases";
import Loader from "@/app/battles/components/Loader/Loader";
import ChipsIcon from "@/assets/icons/coin.svg";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useAppContext } from "@/contexts/AppContext";
import { EBattlePlayerMode } from "@/features/battles/constants";
import type { ICaseBattle } from "@/features/battles/types";

const BattleTile = ({ battle }: IBattleTileProps) => {
  const { getServerTime } = useAppContext();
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
  }, [battle]);

  return (
    <div className="relative mb-3 grid h-[120px] w-full grid-cols-[0.8fr_1.1fr_0.9fr] items-center rounded-lg bg-dark-secondary p-3">
      <div className="flex h-full items-center justify-start gap-2">
        {Array.from({ length: newSlots }).map((_, index) => {
          const user = users[index];
          return (
            <div
              className="flex items-center gap-2"
              key={`battle-${battle.id}-avatar-${index}`}
            >
              {index > 0 && <Icons.Battles className="w-3.5 text-primary" />}
              {/* <div className={`scoped-avatar ${user && "avatar-border"}`}> */}
              <div className="flex size-10 items-center justify-center overflow-hidden rounded-md">
                {user ? (
                  user.id.includes("bot") ? (
                    <div>BOT</div>
                  ) : (
                    <Image
                      src={user.avatar}
                      alt="Avatar"
                      className="rounded-md border border-gold-main"
                      width={40}
                      height={40}
                    />
                  )
                ) : (
                  <Loader type="list" />
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="cases">
        <Cases cases={battle.cases} selector currentRound={currentCrate} />
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="cost">
          <span>
            <ChipsIcon />
            <span className="gradient-primary">{battle.joinCost}</span>
          </span>
          <span>join cost</span>
        </div>

        <Link href={`/battles/${battle.id}`}>
          <Button
            className="h-8 w-20"
            variant={isRunning ? "secondary" : "default"}
            shadows={isRunning ? "gold" : "default"}
          >
            {isRunning ? "Join" : "View"}
          </Button>
        </Link>
      </div>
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
