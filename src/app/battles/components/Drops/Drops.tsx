"use client";

import "./Drops.scss";

import React, { useMemo } from "react";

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
}: {
  user: IBattleUser;
  total_rounds: number;
  currentCrate: number;
  drops: ICaseSkin[] | undefined;
  ended: boolean;
  amountWon: (userId: string) => number | undefined;
}) => {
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
      className={`drops-content ${ended && amountWon(user.id) === 0 && "dim"}`}
    >
      <div className="drops-header">
        <Avatar
          user={user}
          total_won={won ? won.toString() : ""}
          type="drops-header"
        />
      </div>
      <div className="drops">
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

export default Drops;
