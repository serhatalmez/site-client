"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

import Spinner from "@/app/battles/components/Spinner/Spinner";

import { IBattleUser, ICase, ICaseSkin } from "@/features/battles/types";

import "@/app/battles/components/Game/Game.scss";
import { useAppContext } from "@/contexts/AppContext";

const Game = ({ id, users, crate, state, mode, slots }: IGameProps) => {
  const { me } = useAppContext();

  const [userItems, setUserItems] = useState<{ [key: string]: ICaseSkin[] }>(
    {}
  );

  const usersWithSlots = [
    ...Array.from(
      { length: slots },
      (_, index) =>
        users[index] || {
          id: `empty-${index}`,
        }
    ),
  ];

  useEffect(() => {
    const generateItemsForUsers = () => {
      const itemsForUsers: { [key: string]: ICaseSkin[] } = {};

      if (crate?.items?.length) {
        usersWithSlots.forEach((user) => {
          if (user.id)
            itemsForUsers[user.id] = Array.from(
              { length: 40 },
              () =>
                crate.items![Math.floor(Math.random() * crate.items!.length)]
            );
        });
      }

      setUserItems(itemsForUsers);
    };

    generateItemsForUsers();
    console.log()
  }, [users, crate]);


  // GET ELAPSED TIME / number of cases * animation duration
  // Get current drop / case items to pass to spinner for animation along with elapsed time for that animation duration so that we can load mid spin
  // Count up total for each user
  // at end add countup animation

  return (
    <div className={`battle-game mode-${slots}`}>
      {users &&
        Array.from({ length: slots }, (_, index) => {
          const user = usersWithSlots[index]
            ? usersWithSlots[index]
            : undefined;

          return (
            <React.Fragment key={`spinner-${index}`}>
              <Spinner
                battleId={id}
                items={user?.id ? (userItems[user?.id] as ICaseSkin[]) : []}
                // winning_item={user?.winning_item as ICaseSkin}
                user={user}
                state={state}
                isSelf={users[0]?.id === me?.id}
                seat={index}
                // total_won={user?.total_won as string}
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
  users: IBattleUser[];
  crate: ICase;
  state: string;
  mode: string;
  slots: number;
}

export { Game };
