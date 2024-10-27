"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Spinner from "@/app/battles/components/Spinner/Spinner";
import {
  IBattleUser,
  ICase,
  ICaseBattleWinners,
  ICaseSkin,
} from "@/features/battles/types";
import "@/app/battles/components/Game/Game.scss";
import { useAppContext } from "@/contexts/AppContext";

const Game = ({
  id,
  users,
  state,
  mode,
  slots,
  currentCrate,
  joinPrice,
  useIsEnded,
  drops,
  roundDuration,
  currentRound,
  useRoundElapseTime,
  goldenSpin,
  eosBlockId,
  amountWon,
  winners,
  versus,
  setPositions
}: IGameProps) => {
  const { me } = useAppContext();

  const userItems = useMemo(() => {
    let currentRoundDrops: ICaseSkin[] = [];
    users.map((user, index) => {
      currentRoundDrops.push(drops[index][currentRound]);
    });

    return currentRoundDrops;
  }, [drops, currentRound, users]);

  const goldDummyItem: ICaseSkin = {
    odds: 0,
    ticketEnd: 0,
    ticketStart: 0,
    id: -1,
    name: "Gold",
    imageUrl: "/assets/img/games/cases/gold.png",
    rarity: "rare",
    price: 0,
  };

  const usersWithSlots = Array.from(
    { length: slots },
    (_, index) => users[index] || { id: `empty-${index}` }
  ) as IBattleUser[];

  const getDrops = (index: number) => {
    return drops[index][currentRound];
  };

  useEffect(() => {
    // console.log(userItems[2])
    // console.log(currentRound)
    // console.log(battle)
  }, []);

  return (
    <div className={`battle-game mode-${slots}`}>
      {usersWithSlots.map((user, index) => (
        <React.Fragment key={`spinner-${index}`}>
          <Spinner
            battleId={id}
            user={user}
            state={state}
            isSelf={users[0]?.id === me?.id}
            seat={setPositions(user.id) ?? index }
            currentCrate={currentCrate}
            currentRound={currentRound}
            joinPrice={joinPrice}
            useIsEnded={useIsEnded}
            useRoundElapseTime={useRoundElapseTime}
            roundDuration={roundDuration}
            winning_item={userItems[setPositions(user.id) ?? index]}
            goldenSpin={goldenSpin}
            drops={drops[setPositions(user.id) ?? index]}
            amountWon={amountWon}
            type="game"
          />
        </React.Fragment>
      ))}
      <Image
        src={`https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/games/battles/spinner-seperator-${
          versus() === "2vs2" ? 5 : slots
        }${mode !== "NORMAL" ? "-" + mode.toLowerCase() : ""}.png`}
        alt="Seperator"
        className="spinner-seperator"
        width={327}
        height={327}
      />
      {eosBlockId !== null && currentRound === -1 && !useIsEnded && (
        <div className="prompt-mask">
          <div className="prompt">
            <span>Awaiting EOS block:</span>
            <span>{eosBlockId}</span>
          </div>
        </div>
      )}
    </div>
  );
};

interface IGameProps {
  id: string;
  users: IBattleUser[];
  // winners: ICaseBattleWinners;
  crate: ICase;
  state: string;
  mode: string;
  slots: number;
  currentCrate: ICase;
  joinPrice: number;
  useIsEnded: boolean;
  drops: ICaseSkin[][];
  MULTIPLIER: number;
  useRoundElapseTime: number;
  roundDuration: number;
  currentRound: any;
  goldenSpin: boolean;
  eosBlockId: number | null;
  amountWon: (id: string) => number | undefined;
  winners: ICaseBattleWinners;
  versus: () => string;
  setPositions: (id: string) => number;
}

export { Game };
