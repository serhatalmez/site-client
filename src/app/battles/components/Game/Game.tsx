"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Spinner from "@/app/battles/components/Spinner/Spinner";
import {
  IBattleUser,
  ICase,
  ICaseBattleWinners,
  ICaseSkin,
  ICreateBattleCase,
} from "@/features/battles/types";
import "@/app/battles/components/Game/Game.scss";
import { useAppContext } from "@/contexts/AppContext";
import { useBattleContext } from "@/contexts/BattleContext";
import { Button } from "@/components/Button";
import { useRouter } from "next/navigation";

import {
  BattleModeIcons,
  BattleModeTexts,
  BattlePlayerModeTexts,
  EBattleMode,
  EBattlePlayerMode,
} from "@/features/battles/constants";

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
}: IGameProps) => {
  const { me } = useAppContext();
  const { getCases, setSelectedCases, getBattle, setIsPrivate, setSelectedMode, setSelectedVersus } = useBattleContext();
  const router = useRouter();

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
      (_, index) => users.find(user => user.seat === index) || { id: `empty-${index}`, seat: index }
  ).sort((a, b) => {
    if (versus() === "2vs2") {
      const order = [0, 2, 1, 3];
      return order.indexOf(a.seat as number) - order.indexOf(b.seat as number);
    }
    return a.seat && b.seat ? a.seat - b.seat : 0;
  }) as IBattleUser[];


  useEffect(() => {
    console.log("usersWithSlots", usersWithSlots);
  }, [usersWithSlots]);


  const getDrops = (index: number) => {
    return drops[index][currentRound];
  };

  const handleCreateSame = async () => {
    let currentGame = await getBattle(id);
    let casesToAdd = [] as ICreateBattleCase[];
    (currentGame?.cases as ICreateBattleCase[]).map((c: ICreateBattleCase) => {
      casesToAdd.push({
        id: c.id,
        amount: c.amount ?? 1, // Provide a default value for amount
      });
    });

    let cases = await getCases();
    casesToAdd.map((item) => {
      const caseIndex = cases.findIndex((c) => c.id === item.id);
      if (caseIndex !== -1) {
        cases[caseIndex].amount = item.amount;
      }
    });

    console.log(currentGame);
    setIsPrivate(currentGame?.isPrivate as boolean);
    setSelectedMode(currentGame?.mode as EBattleMode);
    setSelectedVersus(currentGame?.playerMode as EBattlePlayerMode);
    setSelectedCases(cases);

    router.push("/battles/create");
  };

  return (
    <div className={`battle-game mode-${slots}`}>
      {state === "FINISHED" && (
        <div className="recreate-button">
          <Button
            type="primary"
            onClick={() => {
              handleCreateSame();
            }}
          >
            CREATE SAME
            {/* <Image
              src={"/assets/img/app/chips.svg"}
              width={16}
              height={16}
              alt="coins"
            />
            {joinPrice} */}
          </Button>
        </div>
      )}
      {/*{versus()}*/}
      <div className={`battle-game-content`}>
        {usersWithSlots.map((user, index) => (
          <React.Fragment key={`spinner-${index}`}>
            <Spinner
              battleId={id}
              user={user}
              state={state}
              isSelf={users[0]?.id === me?.id}
              seat={user.seat as number}
              currentCrate={currentCrate}
              currentRound={currentRound}
              joinPrice={joinPrice}
              useIsEnded={useIsEnded}
              useRoundElapseTime={useRoundElapseTime}
              roundDuration={roundDuration}
              winning_item={userItems[index]}
              goldenSpin={goldenSpin}
              drops={drops[index]}
              amountWon={amountWon}
              versus={versus}
              type="game"
            />
          </React.Fragment>
        ))}
      </div>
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
}

export { Game };
