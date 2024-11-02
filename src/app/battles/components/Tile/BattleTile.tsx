import React, { useEffect, useState, useRef, use } from "react";

import { Button } from "@/components/ui/button";
// import "@/app/battles/components/Tile/BattleTile.scss";
import Avatar from "@/app/battles/components/Avatar/Avatar";
import { Cases } from "@/app/battles/components/Cases";
import Link from "next/link";
import Image from "next/image";
import ChipsIcon from "@/assets/icons/coin.svg";
import { Icons } from "@/constants/icons";
import { ICaseBattle } from "@/features/battles/types";
import { EBattlePlayerMode } from "@/features/battles/constants";
import Loader from "@/app/battles/components/Loader/Loader";
import { useAppContext } from "@/contexts/AppContext";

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
        : battle.playerMode === EBattlePlayerMode.TWO_V_TWO
          ? 4
          : 2;

  useEffect(() => {
    if (!battle || !battle.timestampCreatedAt) return;

    const totalCaseAmount = battle.cases.reduce(
      (acc, battleCase) => acc + (battleCase.amount ?? 1),
      0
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
      } else {
        if (currentCrate !== previousCrate.current) {
          setCurrentCrate(currentCrate);

          previousCrate.current = currentCrate;
        }
      }
    }, 100);

    return () => clearInterval(interval);
  }, [battle]);

  return (
    <div className="grid grid-cols-[0.8fr_1.1fr_0.9fr] items-center w-full h-[120px] rounded-lg mb-3 relative bg-dark-secondary p-3">
      <div className="flex items-center justify-start h-full gap-2">
        {Array.from({ length: newSlots }).map((_, index) => {
          const user = users[index];
          return (
            <div
              className="flex items-center gap-2"
              key={`battle-${battle.id}-avatar-${index}`}
            >
              {index > 0 && <Icons.BattlesGold className="w-3.5" />}
              {/* <div className={`scoped-avatar ${user && "avatar-border"}`}> */}
              <div className="flex items-center justify-center w-10 h-10 overflow-hidden rounded-md">
                {user ? (
                  user.id.includes("bot") ? (
                    <div>BOT</div>
                  ) : (
                    <Image
                      src={user.avatar}
                      alt="Avatar"
                      className="border rounded-md border-gold-main"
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
        <Cases
          cases={battle.cases}
          selector={true}
          currentRound={currentCrate}
        />
      </div>
      <div className="flex">
        <div className="cost">
          <span>
            <ChipsIcon />
            <span className="gradient-primary">{battle.joinCost}</span>
          </span>
          <span>join cost</span>
        </div>

        <Link href={`/battles/${battle.id}`}> 
          <Button
            className="w-20 h-8"
            variant={isRunning ? "secondary" : "default"}
            shadows={isRunning ? "gold" : "black"}
          >
            {isRunning ? "Join" : "View"}
          </Button>
        </Link>
      </div>
      <div className="absolute flex items-center justify-center gap-2 text-xs text-white capitalize top-3 left-3">
        <Icons.BattlesGold className="w-3 h-3" />
        {battle.mode.toLocaleLowerCase()}
      </div>
    </div>
  );
};

interface IBattleTileProps {
  battle: ICaseBattle;
}

export default BattleTile;
