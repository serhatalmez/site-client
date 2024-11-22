"use client";

import "./Drops.scss";

import React, { useMemo } from "react";
import { twMerge } from "tailwind-merge";

import Avatar from "@/app/battles/components/Avatar/Avatar";
import ItemCard from "@/app/battles/components/ItemCard/ItemCard";
import type { IBattleUser, ICaseSkin } from "@/features/battles/types";

const Drops = ({
  user,
  total_rounds,
  currentCrate,
  drops,
  ended,
  amountWon,
  propStyling,
}: DropsProps) => {
  const won = useMemo(() => {
    if (!user || !drops) return [0];
    let wonacc = 0;

    drops.forEach((drop, index) => {
      if (index - 1 < (ended ? drops.length : currentCrate)) {
        wonacc += drop.price;
      }
    });
    return [wonacc.toFixed(2)];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentCrate, user, ended]);

  return (
    <div
      className={twMerge(
        ended && amountWon(user.id) === 0 ? "opacity-50" : "",
        propStyling,
      )}
    >
      <div className="flex items-center justify-start w-full h-16 px-2 rounded-t-md bg-dark-secondary">
        <Avatar
          user={user.id.includes("empty") ? undefined : user}
          total_won={won ? won.toString() : ""}
          seat={user && user.seat ? user.seat : 0}
        />
      </div>
      <div className="grid gap-2 mt-2 grid-cols-drops last-odd:col-span-full">
        {Array.from({ length: total_rounds }, (_, index) => {
          let drop;

          if (user && drops) {
            if (index - 1 < currentCrate || ended) {
              drop = drops[index];
            }
          }

          return (
            <React.Fragment key={`item-card-${index}`}>
              <ItemCard item={drop} />
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

interface DropsProps {
  user: IBattleUser;
  total_rounds: number;
  currentCrate: number;
  drops: ICaseSkin[];
  ended: boolean;
  amountWon: (userId: string) => number | undefined;
  seat: number;
  propStyling?: string;
}

export default Drops;
