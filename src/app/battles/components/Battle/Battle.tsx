/* eslint-disable react-hooks/rules-of-hooks */
"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { Game } from "@/app/battles/components/Game";
import { Button } from "@/components/Button";
import { Cases } from "@/app/battles/components/Cases";
import { EBattlePlayerMode } from "@/features/battles/constants";

import "@/app/battles/components/Battle/Battle.scss";
import {IBattleUser, ICase, ICaseBattle, ICaseSkin} from "@/features/battles/types";
import Drops from "../Drops/Drops";
import { useBattleContext } from "@/contexts/BattleContext";
import { useSocketContext } from "@/contexts/SocketContext";
import { motion } from "framer-motion";
import { commafy } from "@/utils/commafy";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useAppContext } from "@/contexts/AppContext";

const SPIN_DURATION = 10000; // duration of each roll in milliseconds
const ADDITIONAL_SPIN_DURATION = 20000; // additional duration for extra roll
const MULTIPLIER = 3; // DROP ITEM PRICE > CASE PRICE * MULTIPLIER

const Battle = ({ id }: { id: string }) => {
  const { socket } = useSocketContext();
  const { getServerTime } = useAppContext();
  const { toggleModal } = useModalContext();

  const [battle, setBattle] = useState<ICaseBattle | null>(null);
  const [currentRound, setCurrentRound] = useState<number>(-1);
  const [isEnded, setIsEnded] = useState<boolean>(false);

  const { getBattle } = useBattleContext();

  // Update battle data callback
  const useUpdateBattle = useCallback(
    (updatedBattle: ICaseBattle) => {
      if (updatedBattle.id === id) {
        setBattle(updatedBattle);
      }
    },
    [id]
  );

  // Transforms id's to drops
  const useFilledDrops = useMemo(() => {
    if (!battle) return null;

    let finalDrops = battle.users.map((user) => {
      let userDrops = user.drops.map((dropId) => {
        for (let currentCase of battle.cases) {
          //@ts-ignore
          let foundItem = currentCase.items.find(
            //@ts-ignore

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

  // Returns total amount of rounds (used for gold spin)
  const useTotalRounds = useMemo(() => {
    if (!battle) return null;
    return battle.cases.reduce((acc, curr) => acc + (curr.amount || 0), 0);
  }, [battle]);

  // Calculate the timings for each round
  // This is used to determine the current round based on the elapsed time (used for gold spin)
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
        // const userDrops = drops[userIndex]; // Get the user's drops
        // const drop = userDrops[roundIndex]; // Get the drop for this user in the current round
        // if (drop && drop.ticketEnd - drop.ticketStart <= 10000 && battle.goldenSpin) {
        //   // If the drop exists and has a ticket range <= 10,000, set the flag to true
        //   isAnyDropInRange = ADDITIONAL_SPIN_DURATION + previousRoundTime; // Set the flag to true
        //   break; // No need to check more users for this round if we already found a valid drop
        // }
      }
      // Set the round result to true if any drop in this round is valid
      previousRoundTime = isAnyDropInRange;
      roundResults[roundIndex] = isAnyDropInRange;
    }

    // console.log(roundResults);
    return roundResults;
  }, [battle, useFilledDrops, useTotalRounds]);

  // Calculate Elapsed time since the battle started (THIS CALCULATES THE GLOBAL TIME ROUND ELAPSED IS FURTHER DOWN)
  const elapsedTime = useCallback(() => {
    if (!battle) return 0;

    return getServerTime() - battle.timestampCreatedAt * 1000;
  }, [battle]);

  // Calculate the current round based on the elapsed time
  const useCurrentRound = useCallback(() => {
    if (!useRoundTimings || !elapsedTime()) return 0;
    const round = useRoundTimings.findIndex(
      (roundTime) => elapsedTime() < roundTime
    );
    return round;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battle, useRoundTimings, elapsedTime]);

  // Calculate Elapsed time for current round
  const useRoundElapseTime = useMemo(() => {
    if (!battle || !useRoundTimings) return;
    return useRoundTimings[currentRound] - elapsedTime();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battle, currentRound]);

  // Returns round duration for current round (important for gold spin)
  const useRoundDuration = useMemo(() => {
    if (!battle || !useRoundTimings) return;
    return (
      useRoundTimings[currentRound] -
      (useRoundTimings[currentRound - 1] < 0
        ? 0
        : useRoundTimings[currentRound - 1])
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battle, currentRound]);

  // Returns current crate based on round
  const useCurrentCrate = useMemo(() => {
    if (!battle || currentRound === -1) return null;
    let crateSequence = [];
    for (let crate of battle.cases) {
      if (!crate.amount) continue;
      for (let i = 0; i < crate.amount; i++) {
        crateSequence.push(crate);
      }
    }
    return crateSequence[currentRound];
  }, [battle, currentRound]);
  3;

  // Calculate the number of slots based on the player mode for placement adjustment
  const useSlots = useMemo(() => {
    if (!battle) return 0;

    switch (battle.playerMode) {
      case EBattlePlayerMode.TWO_V_TWO:
      case EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE:
        return 4;
      case EBattlePlayerMode.ONE_V_ONE_V_ONE:
        return 3;
      case EBattlePlayerMode.ONE_V_ONE:
      default:
        return 2;
    }
  }, [battle]);

  // Format player mode to text
  const versus = () => {
    if (!battle) return "";

    switch (battle.playerMode) {
      case EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE:
        return "1vs1vs1vs1";
      case EBattlePlayerMode.TWO_V_TWO:
        return "2vs2";
      case EBattlePlayerMode.ONE_V_ONE_V_ONE:
        return "1vs1vs1";
      case EBattlePlayerMode.ONE_V_ONE:
      default:
        return "1vs1";
    }
  };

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, getBattle, useUpdateBattle]);

  // Update current round and isEnded based on 1000ms interval
  useEffect(() => {
    if (!useCurrentRound || !useRoundTimings || !currentRound) return;
    const interval = setInterval(() => {
      if (useCurrentRound() !== currentRound) {
        setCurrentRound(useCurrentRound());
      }
      if (battle?.timestampCreatedAt !== null) {
        if (
          isEnded !==
            elapsedTime() > useRoundTimings[useRoundTimings.length - 1] &&
          (battle?.users[0].drops[0] !== undefined) !== isEnded
        ) {
          setIsEnded(
            isEnded !==
              elapsedTime() > useRoundTimings[useRoundTimings.length - 1] &&
              (battle?.users[0].drops[0] !== undefined) !== isEnded
          );
        }
      }
    }, 1000);

    return () => {
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battle]);

  useEffect(() => {
    if (!battle) return;

    console.log(battle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEnded]);

  const amountWon = (id: string) => {
    if (!battle || !battle.winners) return;
    const amount = battle?.winners.winningTeamUsers.find(
      (userId) => userId === id
    )
      ? battle?.winners.amountPerPlayer
      : 0;

    return amount as number;
  };

  const usersWithSlots = Array.from(
      { length: useSlots || 0 },
      (_, index) => battle && battle.users.find(user => user.seat === index) || { id: `empty-${index}`, seat: index }
  ).sort((a, b) => {
    if (versus() === "2vs2") {
      const order = [0, 2, 1, 3];
      return order.indexOf(a.seat as number) - order.indexOf(b.seat as number);
    }
    return a.seat && b.seat ? a.seat - b.seat : 0;
  }) as IBattleUser[];

  return (
      <div className="battle">
        {/*Header */}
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
              <span className="gradient-primary">
                {commafy(battle?.joinCost)}
              </span>
            </span>
              <span>join cost</span>
            </div>
          </div>
          <div className={`${isEnded && "dimmed"}`}>
            <Cases
                cases={battle?.cases as ICase[]}
                currentRound={currentRound}
                selector={false}
            />
          </div>
          <div className="extras">
            {/* <span>BATTLE - {battle?.id}</span> */}
            <Button
                onClick={() =>
                    toggleModal(EModalType.SHARE_BATTLE, "open", {
                      battleId: battle?.id,
                    })
                }
            >
              <Image
                  src="/assets/img/app/share.svg"
                  width={20}
                  height={20}
                  alt="share"
              />
              {/* Share */}
            </Button>
            <Button
                onClick={() =>
                    toggleModal(EModalType.INFO_BATTLE, "open", {
                      battleId: battle?.id,
                      eosBlockId: battle?.eosBlockId,
                      serverSeed: battle?.serverSeed,
                      publicSeed: battle?.publicSeed,
                      createdAt: battle?.createdAt,
                    })
                }
            >
              <Image
                  src="/assets/img/app/info.svg"
                  width={20}
                  height={20}
                  alt="info"
              />
              {/* Info */}
            </Button>
          </div>
        </div>
        {/*Seperator*/}
        <div className="seperator"></div>
        {/*Sub Header*/}
        <div className="sub-header">
          <span>{versus()}</span>
          {useCurrentCrate ? (
              <motion.div
                  key={battle?.cases[0].id + "currentCrate"}
                  initial={{opacity: 0, x: 40}}
                  animate={{opacity: 1, x: 0}}
                  exit={{opacity: 0, x: -40}}
                  className="current-crate"
              >
                <Image
                    src={useCurrentCrate.imageUrl}
                    width={72}
                    height={72}
                    alt="crate"
                />
                <span>
              <span>{useCurrentCrate.name}</span>
              <span className="gradient-primary">
                <Image
                    src={"/assets/img/app/chips.svg"}
                    width={16}
                    height={16}
                    alt="coins"
                />
                {commafy(useCurrentCrate.price)}
              </span>
            </span>
              </motion.div>
          ) : (
              <div className="battle-info">
                {isEnded ? "FINISHED" : "PREPARING"}
              </div>
          )}
          <span>{battle?.mode}</span>
        </div>
        {/*<div className="info"></div>*/}
        {/*Game*/}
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
                useIsEnded={isEnded as boolean}
                goldenSpin={false}
                amountWon={amountWon}
                eosBlockId={battle ? battle.eosBlockId : null}
                MULTIPLIER={MULTIPLIER}
                winners={battle.winners}
                usersWithSlots={usersWithSlots}
                versus={versus}
            />
        )}
        {/*Drops*/}
        <div className={`drops-container drops-${useSlots}`}>
          {/*{useFilledDrops &&*/}
          {/*    battle &&*/}
          {/*    useTotalRounds &&*/}
          {/*    Array.from({length: useSlots || 0}).map((_, index) => {*/}
          {/*      const user = battle.users.find(user => user.seat === index) || {id: `empty-${index}`, seat: index};*/}
          {/*      return (*/}
          {/*          <React.Fragment key={`drop-section-${index}`}>*/}
          {/*            <Drops*/}
          {/*                user={user as IBattleUser}*/}
          {/*                drops={useFilledDrops[index] as ICaseSkin[] || []}*/}
          {/*                total_rounds={useTotalRounds}*/}
          {/*                currentCrate={currentRound - 1}*/}
          {/*                ended={isEnded}*/}
          {/*                seat={index}*/}
          {/*                versus={versus}*/}
          {/*                amountWon={amountWon}*/}
          {/*            />*/}
          {/*          </React.Fragment>*/}
          {/*      );*/}
          {/*    })}*/}
          {
            usersWithSlots.map((user, index) => (
                <React.Fragment key={`drop-section-${index}`}>
                  <Drops
                      user={user}
                      drops={useFilledDrops ? useFilledDrops[index] : []}
                      total_rounds={useTotalRounds as number}
                      currentCrate={currentRound - 1}
                      ended={isEnded}
                      seat={user.seat as number}
                      amountWon={amountWon}
                      versus={versus}
                  />
                </React.Fragment>
            ))
          }
        </div>

      </div>
  );
};

export {Battle};
