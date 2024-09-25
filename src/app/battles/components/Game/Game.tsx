"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

import Spinner from "@/app/battles/components/Spinner/Spinner";

import { IBattleUser, ICase, ICaseSkin } from "@/features/battles/types";

import "@/app/battles/components/Game/Game.scss";
import { useAppContext } from "@/contexts/AppContext";
import seedrandom from "seedrandom";

import { motion } from "framer-motion";

const Game = ({
  id,
  users,
  crate,
  state,
  mode,
  slots,
  isRolling,
  currentCrate,
  joinPrice,
  ended,
}: IGameProps) => {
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
  ] as IBattleUser[];

  useEffect(() => {
    if (isRolling && crate?.items?.length) {
      setUserItems({});
      const itemsForUsers: { [key: string]: ICaseSkin[] } = {};
      const seed = `${id}-${currentCrate}`; // Use a consistent seed for all players
      const rng = seedrandom(seed);

      usersWithSlots.forEach((user) => {
        if (user.id) {
          const dropIndex = user.drops.findIndex(
            (_, index) => index === currentCrate
          );
          if (dropIndex !== -1) {
            itemsForUsers[user.id] = Array.from(
              { length: 40 },
              () => crate.items![Math.floor(rng() * crate.items!.length)]
            );
            itemsForUsers[user.id][35] = user.drops[dropIndex] as ICaseSkin;
          }
        }
      });

      setUserItems(itemsForUsers);

      console.log(crate.items);
    }
    console.log(isRolling);
  }, [isRolling]);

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
            <React.Fragment key={`spinner-${index}-${isRolling}`}>
              <Spinner
                battleId={id}
                items={user?.id ? (userItems[user?.id] as ICaseSkin[]) : []}
                user={user}
                state={state}
                isSelf={users[0]?.id === me?.id}
                seat={index}
                isRolling={isRolling}
                currentCrate={currentCrate}
                joinPrice={joinPrice}
                ended={ended}
                elapsed_time={0}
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
  isRolling: boolean;
  currentCrate: number;
  joinPrice: number;
  ended: boolean;
}

export { Game };
