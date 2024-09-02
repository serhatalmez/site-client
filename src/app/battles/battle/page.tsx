"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import Game from "@/app/battles/components/Game/Game";
import { Button } from "@/components/Button";
import { Cases } from "@/app/battles/components/Cases";
import Drops from "@/app/battles/components/Drops/Drops";
import { EBattlePlayerMode } from "@/features/battles/constants";

import "@/app/battles/battle/page.scss";
import { ICaseBattle } from "@/features/battles/types";

const Battle = () => {
  const [slots, setSlots] = useState<number>(0);

  const [battle, setBattle] = useState<ICaseBattle | null>(null);

  // Format versus for grid layout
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

    setSlots(newSlots);
  }, []);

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
        id={battle.id}
        users={battle.teams.flat()}
        crate={battle.cases[0].crate}
        state={battle.state}
        mode={battle.mode}
        playerMode={battle.playerMode}
        slots={slots}
      />
      <div className={`drops-container drops-${battle.versus}`}>
        {Array.from({ length: slots }).map((_, index) => {
          const user = battle.users[index];

          return (
            <React.Fragment key={`drop-section-${index}`}>
              <Drops user={user} total_rounds={battle.total_rounds} />
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default Battle;
