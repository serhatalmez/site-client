"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

import Spinner from "@/app/battles/components/Spinner/Spinner";

import "@/app/battles/components/Game/Game.scss";
import { IBattleTeam, ICase, ICaseSkin } from "@/features/battles/types";

const Game = ({ id, users, crate, state, mode, slots }: IGameProps) => {
  const [userItems, setUserItems] = useState<{ [key: string]: ICaseSkin[] }>(
    {}
  );

  useEffect(() => {
    const generateItemsForUsers = () => {
      const itemsForUsers: { [key: string]: ICaseSkin[] } = {};

      if (crate?.skins?.length) {
        users.forEach((user) => {
          if (user.displayName)
            itemsForUsers[user.displayName] = Array.from(
              { length: 40 },
              () =>
                crate.skins![Math.floor(Math.random() * crate.skins!.length)]
            );
        });
      }

      setUserItems(itemsForUsers);
    };

    generateItemsForUsers();
  }, [users, crate]);

  return (
    <div className={`battle-game mode-${mode}`}>
      {users &&
        Array.from({ length: slots }, (_, index) => {
          const user = users[index] ? users[index] : undefined;

          return (
            <React.Fragment key={`spinner-${index}`}>
              <Spinner
                items={
                  user?.displayName
                    ? (userItems[user?.id] as ICaseSkin[])
                    : []
                }
                winning_item={user?.winning_item as ICaseSkin}
                user={user as IBattleTeam}
                total_won={user?.total_won as string}
              />
            </React.Fragment>
          );
        })}
      <Image
        src={`/assets/img/games/battles/spinner-seperator-${
          mode === "2v2" ? 5 : slots
        }.png`}
        alt="Seperator"
        className="spinner-seperator"
        width={327}
        height={327}
      />
    </div>
  );
};

interface IGameProps {
  id: string;
  users: IBattleTeam[];
  crate: ICase;
  state: string;
  mode: string;
  slots: number;
}

export { Game };
