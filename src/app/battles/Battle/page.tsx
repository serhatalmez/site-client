"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { Game } from "@/app/battles/components/Game";
import { Button } from "@/components/Button";
import { Cases } from "@/app/battles/components/Cases";
import { EBattlePlayerMode } from "@/features/battles/constants";

import "@/app/battles/battle/page.scss";
import { ICaseBattle } from "@/features/battles/types";
import { useBattleContext } from "@/contexts/BattleContext";
import Drops from "../components/Drops/Drops";
import socket from "@/config/socket";

const Battle = ({ id }: { id: string }) => {
  const [slots, setSlots] = useState<number>(0);

  const [battle, setBattle] = useState<ICaseBattle | null>(null);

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

    setSlots(newSlots);
  }, [battle]);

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
        id={battle.id.toString()}
        users={battle.users.flat()}
        crate={battle.cases[0]}
        state={battle.state}
        mode={battle.mode}
        slots={slots}
      />
      <div className={`drops-container drops-${slots}`}>
        {Array.from({ length: slots }).map((_, index) => {
          const user = battle.users[index];

          return (
            <React.Fragment key={`drop-section-${index}`}>
              <Drops user={user} total_rounds={battle.cases.length} />
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default Battle;
