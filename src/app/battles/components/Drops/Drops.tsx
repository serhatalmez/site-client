"use client";

import { IBattleUser, ICaseSkin } from "@/features/battles/types";
import ItemCard from "@/app/battles/components/ItemCard/ItemCard";
import React, { useEffect, useMemo } from "react";

import "./Drops.scss";
import Avatar from "@/app/battles/components/Avatar/Avatar";

const Drops = ({
  user,
  total_rounds,
  currentCrate,
  drops,
  ended,
  amountWon,
    versus
}: {
  user: IBattleUser;
  total_rounds: number;
  currentCrate: number;
  drops: ICaseSkin[] | undefined;
  ended: boolean;
  amountWon: (userId: string) => number | undefined;
  versus: () => string;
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
      style={{ order: ` ${versus && user?.seat && versus() === '2vs2' && (user?.seat === 0 ? 0 : user?.seat === 1 ? 2 : user?.seat === 2 ? 1 : user?.seat === 3 && 3)}`}}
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
          const drop =
            user && drops && index - 1 < currentCrate
              ? drops[index]
              : ended && drops
              ? drops[index]
              : undefined;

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
