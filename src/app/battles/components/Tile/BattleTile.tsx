import React, { useEffect, useRef, useState } from "react";

import { Button } from "@/components/Button";
import "@/app/battles/components/Tile/BattleTile.scss";
import { Cases } from "@/app/battles/components/Cases";
import Link from "next/link";
import Image from "next/image";
import ChipsIcon from "@/assets/icons/chips.svg";
import EyeIcon from "@/assets/icons/eye.svg";
import BattlesIcon from "@/assets/icons/battles.svg";
import { ICaseBattle } from "@/features/battles/types";
import { EBattlePlayerMode } from "@/features/battles/constants";
import Loader from "@/app/battles/components/Loader/Loader";
import { useAppContext } from "@/contexts/AppContext";

const BattleTile = ({ battle }: IBattleTileProps) => {
  const { getServerTime } = useAppContext();
  const [currentCrate, setCurrentCrate] = useState(0);
  const previousCrate = useRef(0);
  const users = battle.users.flat();

  const newSlots =
    battle.playerMode === EBattlePlayerMode.ONE_V_ONE_V_ONE
      ? 3
      : battle.playerMode === EBattlePlayerMode.ONE_V_ONE
      ? 2
      : 4;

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
    <div className="scoped-battle-tile">
      <div className="users">
        {Array.from({ length: newSlots }).map((_, index) => {
          const user = users[index];
          return (
            <div className="user" key={`battle-${battle.id}-avatar-${index}`}>
              {index > 0 &&
                battle.playerMode !== EBattlePlayerMode.TWO_V_TWO && (
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="swords"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M1.00606 4.73875C0.851821 4.5794 0.766091 4.36268 0.768168 4.13734L0.797277 0.98002C0.802095 0.457472 1.21096 0.0350805 1.71679 0.0301044L4.77306 3.8102e-05C4.99118 -0.00210767 5.20097 0.0864569 5.35522 0.245797L9.60682 4.63798L5.25768 9.13093L1.00606 4.73875ZM19.2135 0.0139386C18.9954 0.0117926 18.7856 0.100357 18.6314 0.259698L7.0149 12.2602L11.3641 16.7532L22.9805 4.75265C23.1348 4.59331 23.2205 4.37658 23.2184 4.15125L23.1893 0.993923C23.1845 0.471375 22.7756 0.048985 22.2698 0.0440084L19.2135 0.0139386ZM4.22485 12.7689C3.95293 12.488 3.51206 12.488 3.24014 12.7689L1.92719 14.1253C1.65527 14.4061 1.65527 14.8616 1.92719 15.1425L3.65044 16.9228C3.92236 17.2036 3.92236 17.6591 3.65044 17.94L0.203941 21.5004C-0.0679803 21.7814 -0.0679803 22.2368 0.20394 22.5178L1.43484 23.7893C1.70676 24.0702 2.14763 24.0702 2.41955 23.7893L5.86605 20.2288C6.13797 19.948 6.57884 19.948 6.85076 20.2288L8.57401 22.0091C8.84593 22.29 9.2868 22.29 9.55872 22.0091L10.8717 20.6527C11.1436 20.3718 11.1436 19.9163 10.8717 19.6355L4.22485 12.7689ZM13.1283 19.6355C12.8564 19.9163 12.8564 20.3718 13.1283 20.6527L14.4413 22.0091C14.7132 22.29 15.1541 22.29 15.426 22.0091L17.1492 20.2288C17.4211 19.948 17.862 19.948 18.1339 20.2288L21.5804 23.7893C21.8524 24.0702 22.2932 24.0702 22.5652 23.7893L23.7961 22.5178C24.068 22.2368 24.068 21.7814 23.7961 21.5004L20.3496 17.94C20.0776 17.6591 20.0776 17.2036 20.3496 16.9228L22.0728 15.1425C22.3448 14.8616 22.3448 14.4061 22.0728 14.1253L20.7599 12.7689C20.4879 12.488 20.0471 12.488 19.7751 12.7689L13.1283 19.6355Z"
                      fill="black"
                    />
                  </svg>
                )}

              {
                index === 2 && battle.playerMode === EBattlePlayerMode.TWO_V_TWO && (
                      <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="swords"
                      >
                        <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M1.00606 4.73875C0.851821 4.5794 0.766091 4.36268 0.768168 4.13734L0.797277 0.98002C0.802095 0.457472 1.21096 0.0350805 1.71679 0.0301044L4.77306 3.8102e-05C4.99118 -0.00210767 5.20097 0.0864569 5.35522 0.245797L9.60682 4.63798L5.25768 9.13093L1.00606 4.73875ZM19.2135 0.0139386C18.9954 0.0117926 18.7856 0.100357 18.6314 0.259698L7.0149 12.2602L11.3641 16.7532L22.9805 4.75265C23.1348 4.59331 23.2205 4.37658 23.2184 4.15125L23.1893 0.993923C23.1845 0.471375 22.7756 0.048985 22.2698 0.0440084L19.2135 0.0139386ZM4.22485 12.7689C3.95293 12.488 3.51206 12.488 3.24014 12.7689L1.92719 14.1253C1.65527 14.4061 1.65527 14.8616 1.92719 15.1425L3.65044 16.9228C3.92236 17.2036 3.92236 17.6591 3.65044 17.94L0.203941 21.5004C-0.0679803 21.7814 -0.0679803 22.2368 0.20394 22.5178L1.43484 23.7893C1.70676 24.0702 2.14763 24.0702 2.41955 23.7893L5.86605 20.2288C6.13797 19.948 6.57884 19.948 6.85076 20.2288L8.57401 22.0091C8.84593 22.29 9.2868 22.29 9.55872 22.0091L10.8717 20.6527C11.1436 20.3718 11.1436 19.9163 10.8717 19.6355L4.22485 12.7689ZM13.1283 19.6355C12.8564 19.9163 12.8564 20.3718 13.1283 20.6527L14.4413 22.0091C14.7132 22.29 15.1541 22.29 15.426 22.0091L17.1492 20.2288C17.4211 19.948 17.862 19.948 18.1339 20.2288L21.5804 23.7893C21.8524 24.0702 22.2932 24.0702 22.5652 23.7893L23.7961 22.5178C24.068 22.2368 24.068 21.7814 23.7961 21.5004L20.3496 17.94C20.0776 17.6591 20.0776 17.2036 20.3496 16.9228L22.0728 15.1425C22.3448 14.8616 22.3448 14.4061 22.0728 14.1253L20.7599 12.7689C20.4879 12.488 20.0471 12.488 19.7751 12.7689L13.1283 19.6355Z"
                            fill="black"
                        />
                      </svg>
                  )
              }
              <div className={`scoped-avatar ${user && "avatar-border"}`}>
                {user ? (
                    user.id.includes("bot") ? (
                        <div>BOT</div>
                    ) : (
                        <Image
                            src={user.avatar}
                            alt="Avatar"
                            className="avatar"
                            width={32}
                            height={32}
                        />
                    )
                ) : (
                    <Loader type="list"/>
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
      <div className="extras">
        <div className="cost">
          <span>
            <ChipsIcon/>
            <span className="gradient-primary">{battle.joinCost}</span>
          </span>
          <span>join cost</span>
        </div>
        <div className="buttons">
          <Link href={`/battles/${battle.id}`} className="join">
            <Button type="primary">JOIN</Button>
          </Link>
          <Link href={`/battles/${battle.id}`}>
            <Button>
              <EyeIcon/>
            </Button>
          </Link>
        </div>
      </div>
      <div className="type">
        <BattlesIcon/>
        {battle.mode}
      </div>
    </div>
  );
};

interface IBattleTileProps {
  battle: ICaseBattle;
}

export default BattleTile;
