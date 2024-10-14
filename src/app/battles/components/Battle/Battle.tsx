/* eslint-disable react-hooks/rules-of-hooks */
"use client";

import React, { useEffect, useMemo, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";

import { Game } from "@/app/battles/components/Game";
import { Button } from "@/components/Button";
import { Cases } from "@/app/battles/components/Cases";
import { EBattlePlayerMode } from "@/features/battles/constants";

import "@/app/battles/components/Battle/Battle.scss";
import { ICase, ICaseBattle, ICaseSkin } from "@/features/battles/types";
import { useBattleContext } from "@/contexts/BattleContext";
import Drops from "../Drops/Drops";
import { useSocketContext } from "@/contexts/SocketContext";

const SPIN_DURATION = 10000; // duration of each roll in milliseconds
const ADDITIONAL_SPIN_DURATION = 20000; // additional duration for extra roll
const MULTIPLIER = 3; // DROP ITEM PRICE > CASE PRICE * MULTIPLIER

const Battle = ({ id }: { id: string }) => {
  const { socket } = useSocketContext();

  const [battle, setBattle] = useState<ICaseBattle | null>(null);
  const [currentRound, setCurrentRound] = useState<number>(-1);
  // const [isRollingSecond,setIsRollingSecond] = useState<boolean>(false);

  const { getBattle } = useBattleContext();

  // Update battle data callback
  const useUpdateBattle = useCallback(
    (updatedBattle: ICaseBattle) => {
      if (updatedBattle.id === parseInt(id)) {
        setBattle(updatedBattle);
      }
    },
    [id]
  );

  // Get drops for each user with filled data
  const useFilledDrops = useMemo(() => {
    if (!battle) return null;

    let finalDrops = battle.users.map((user) => {
      let userDrops = user.drops.map((dropId) => {
        for (let currentCase of battle.cases) {
          let foundItem = currentCase.items.find(
            (item) => item.id === (dropId as unknown as number)
          );
          if (foundItem) return foundItem;
        }
        return null;
      });
      return userDrops;
    });

    return finalDrops;
  }, [battle]);

  const useTotalRounds = useMemo(() => {
    if (!battle) return null;
    return battle.cases.reduce((acc, curr) => acc + (curr.amount || 0), 0);
  }, [battle]);

  // Calculate the timings for each round
  // This is used to determine the current round based on the elapsed time
  const useRoundTimings = useMemo(() => {
    if (!battle || !useFilledDrops || !useTotalRounds) return;

    let previousRoundTime = 0;

    const roundResults = Array(useTotalRounds).fill(false); // Initialize an array for each round, default to false
    const drops = useFilledDrops; // Get the filled drops

    // Loop through each round index
    for (let roundIndex = 0; roundIndex < useTotalRounds; roundIndex++) {
      let isAnyDropInRange = SPIN_DURATION + previousRoundTime; // Flag for whether any drop in this round is valid

      // Loop through each user's drops
      for (let userIndex = 0; userIndex < useFilledDrops.length; userIndex++) {
        const userDrops = drops[userIndex]; // Get the user's drops

        const drop = userDrops[roundIndex]; // Get the drop for this user in the current round

        if (drop && drop.ticketEnd - drop.ticketStart <= 10000) {
          // If the drop exists and has a ticket range <= 10,000, set the flag to true
          isAnyDropInRange = ADDITIONAL_SPIN_DURATION + previousRoundTime; // Set the flag to true
          break; // No need to check more users for this round if we already found a valid drop
        }
      }
      // Set the round result to true if any drop in this round is valid
      previousRoundTime = isAnyDropInRange;
      roundResults[roundIndex] = isAnyDropInRange;
    }
    return roundResults;
  }, [battle, useFilledDrops, useTotalRounds]);

  // Calculate Elapsed time since the battle started
  const elapsedTime = useCallback(() => {
    if (!battle) return 0;

    const syncedDateNow = new Date().setMilliseconds(0); // Sync time from client
    const syncedDateStart = new Date(
      battle.timestampCreatedAt * 1000
    ).setMilliseconds(0); // Sync time from server

    const elapsed = syncedDateNow - syncedDateStart; // Calculate elapsed time
    return elapsed;
  }, [battle]);

  // Check if the battle has ended
  const useIsEnded = useMemo(() => {
    if (!battle || !useRoundTimings) return;
    return elapsedTime() > useRoundTimings[useRoundTimings.length - 1];
  }, [currentRound, battle]);

  // Calculate the current round based on the elapsed time
  const useCurrentRound = useCallback(() => {
    if (!useRoundTimings || !elapsedTime()) return 0;
    const round = useRoundTimings.findIndex(
      (roundTime) => elapsedTime() < roundTime
    );
    return round;
  }, [battle, useRoundTimings, elapsedTime]);

  // Calculate Elapsed time for current round
  const useRoundElapseTime = useMemo(() => {
    if (!battle || !useRoundTimings) return;
    return useRoundTimings[currentRound] - elapsedTime();
  }, [battle, currentRound]);

  const useRoundDuration = useMemo(() => {
    if (!battle || !useRoundTimings) return;
    return (
      useRoundTimings[currentRound] -
      (useRoundTimings[currentRound - 1] < 0
        ? 0
        : useRoundTimings[currentRound - 1])
    );
  }, [battle, currentRound]);

  // Calculate the current case since we are using amount of cases in object and return current case object
  const useCurrentCrate = useMemo(() => {
    if (!battle) return null;

    /// since each object of the cases has an amount, we can use this to determine the current crate
    let currentCrate = 0;
    let totalAmount = 0;
    for (let crate of battle.cases) {
      totalAmount += crate.amount || 0;
      if (elapsedTime() < totalAmount * SPIN_DURATION) {
        break;
      }
      currentCrate++;
    }
    return battle.cases[0] as ICase;
  }, [battle, currentRound]);

  // Calculate the number of slots based on the player mode
  const useSlots = useMemo(() => {
    if (!battle) return 0;
    switch (battle.playerMode) {
      case EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE:
      case EBattlePlayerMode.TWO_V_TWO:
        return 4;
      case EBattlePlayerMode.ONE_V_ONE_V_ONE:
        return 3;
      case EBattlePlayerMode.ONE_V_ONE:
      default:
        return 2;
    }
  }, [battle]);

  // Battle update listener
  useEffect(() => {
    socket.on("game:battles:update", useUpdateBattle);
    getBattle(id).then((battle) => {
      if (!battle) return;

      useUpdateBattle(battle);
    });

    return () => {
      socket.off("game:battles:update");
    };
  }, [id, getBattle, useUpdateBattle]);

  // Update current round based on 1000ms interval
  useEffect(() => {
    if (!useCurrentRound || !useRoundTimings || !currentRound) return;
    const interval = setInterval(() => {
      if (useCurrentRound() !== currentRound) {
        setCurrentRound(useCurrentRound());
      }
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, [battle]);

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
              <span className="gradient-primary">{battle?.joinCost}</span>
            </span>
            <span>join cost</span>
          </div>
        </div>
        <div>
          <Cases
              battle={{currentRound: currentRound, cases: battle?.cases ? battle.cases : []}}
              // currentCrate={currentRound}
              currentRound={currentRound}
              selector={false}
          />
        </div>
        <div className="extras">
          <span>BATTLE - {battle?.id}</span>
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
      {battle && (
        <Game
          id={battle.id.toString()}
          users={battle.users.flat()}
          crate={useCurrentCrate ? useCurrentCrate : ({} as ICase)}
          state={battle.state}
          mode={battle.mode}
          slots={useSlots}
          currentCrate={useCurrentCrate ? useCurrentCrate : ({} as ICase)}
          joinPrice={battle.joinCost}
          useRoundElapseTime={useRoundElapseTime as number}
          roundDuration={useRoundDuration as number}
          drops={useFilledDrops as ICaseSkin[][]}
          currentRound={currentRound}
          useIsEnded={useIsEnded as boolean}
          MULTIPLIER={MULTIPLIER}
        />
      )}
      <div className={`drops-container drops-${useSlots}`}>
        {useFilledDrops &&
          battle &&
          useTotalRounds &&
          Array.from({ length: useSlots ? useSlots : 0 }).map((_, index) => (
            <React.Fragment key={`drop-section-${index}`}>
              <Drops
                user={battle.users[index]}
                drops={useFilledDrops[index] as ICaseSkin[]}
                total_rounds={useTotalRounds}
                currentCrate={currentRound - 1}
                ended={useIsEnded as boolean}
              />
            </React.Fragment>
          ))}
      </div>
    </div>
  );
};

export { Battle };
