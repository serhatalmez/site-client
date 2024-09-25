"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { Game } from "@/app/battles/components/Game";
import { Button } from "@/components/Button";
import { Cases } from "@/app/battles/components/Cases";
import { EBattlePlayerMode } from "@/features/battles/constants";

import "@/app/battles/components/Battle/Battle.scss";
import { ICaseBattle } from "@/features/battles/types";
import { useBattleContext } from "@/contexts/BattleContext";
import Drops from "../Drops/Drops";
import socket from "@/config/socket";

const Battle = ({ id }: { id: string }) => {
  const [slots, setSlots] = useState<number>(0);

  const [battle, setBattle] = useState<ICaseBattle | null>(null);
  const [isRolling, setIsRolling] = useState<boolean>(false);
  const [totalRounds, setTotalRounds] = useState<number>(0);
  const [currentCrate, setCurrentCrate] = useState<number>(-1);
  const previousCrate = useRef<number>(-1);
  const [ended, setEnded] = useState<boolean>(false);

  const currentDrop = useMemo(() => {
    console.log(currentCrate, totalRounds);
    return ended ? totalRounds : currentCrate - 1;
  }, [currentCrate, totalRounds, isRolling, ended]);

  const { getBattle } = useBattleContext();

  const onBattleUpdate = (_battle: ICaseBattle) => {
    if (_battle.id === parseInt(id)) {
      setBattle(_battle);
    }
  };

  useEffect(() => {
    socket.on("battle:update", onBattleUpdate);

    const getBattleAndSet = async (id: string) => {
      const battle = await getBattle(id);
      setBattle(battle);
    };

    getBattleAndSet(id);
  }, []);

  useEffect(() => {
    if (!battle) return;

    const newSlots =
      battle.playerMode === EBattlePlayerMode.ONE_V_ONE_V_ONE
        ? 3
        : battle.playerMode === EBattlePlayerMode.ONE_V_ONE
        ? 2
        : battle.playerMode === EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE
        ? 4
        : battle.playerMode === EBattlePlayerMode.TWO_V_TWO
        ? 4
        : 2;
    setTotalRounds(
      battle.cases.reduce((acc, curr) => acc + (curr.amount || 0), 0)
    );
    setSlots(newSlots);
  }, [battle]);

  useEffect(() => {
    if (!battle || !battle.timestampCreatedAt) return;

    const totalCaseAmount = battle.cases.reduce(
      (acc, battleCase) => acc + (battleCase.amount ?? 0),
      0
    );
    const spinDuration = 7300; // duration of each roll in milliseconds
    const totalDuration = totalCaseAmount * spinDuration;

    const interval = setInterval(() => {
      const elapsedTime = Date.now() - battle.timestampCreatedAt * 1000;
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
        setEnded(true);
      } else {
        console.log(currentCrate, previousCrate.current);
        if (currentCrate !== previousCrate.current) {
          setIsRolling(true);
          setCurrentCrate((prevCrate) => {
            if (prevCrate !== currentCrate) {
              return currentCrate;
            }
            return prevCrate;
          });
          previousCrate.current = currentCrate;
          setTimeout(() => setIsRolling(false), spinDuration - 300);
        }
      }
    }, 100);

    return () => clearInterval(interval);
  }, [battle?.timestampCreatedAt, battle?.cases]);

  if (!battle) return null;

  return (
    <div className="battle">
      <div className="header">
        <div className="left">
          <Link href={"/battles/"}>
            <Button>BACK TO BATTLES</Button>
          </Link>
          <div className="cost">
            <span>
              <Image
                src={"/assets/img/app/chips.svg"}
                width={16}
                height={16}
                alt="coins"
              />
              <span className="gradient-primary">{battle.joinCost}</span>
            </span>
            <span>join cost</span>
          </div>
        </div>
        <div>
          <Cases
            battle={{ currentRound: battle.currentRound, cases: battle.cases }}
            currentCrate={currentCrate}
            selector={false}
          />
        </div>
        <div className="extras">
          <span>BATTLE - {battle.id}</span>
          <Button>
            <Image
              src="/assets/img/app/share.svg"
              width={20}
              height={20}
              alt="share"
            />
            Share
          </Button>
          <Button>
            <Image
              src="/assets/img/app/info.svg"
              width={20}
              height={20}
              alt="info"
            />
            Info
          </Button>
        </div>
      </div>
      <div className="info"></div>
      <Game
        id={battle.id.toString()}
        users={battle.users.flat()}
        crate={battle.cases[currentCrate]}
        state={battle.state}
        mode={battle.mode}
        isRolling={isRolling}
        slots={slots}
        currentCrate={currentCrate}
        joinPrice={battle.joinCost}
        ended={ended}
      />
      <div className={`drops-container drops-${slots}`}>
        {Array.from({ length: slots }).map((_, index) => {
          const user = battle.users[index];

          return (
            <React.Fragment key={`drop-section-${index}`}>
              <Drops
                user={user}
                total_rounds={totalRounds}
                currentCrate={currentDrop}
              />
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export { Battle };
