"use client";

import { IBattleUser } from "@/features/battles/types";
import ItemCard from "@/app/battles/components/ItemCard/ItemCard";
import React, { useMemo } from "react";

import "./Drops.scss";
import Avatar from "@/app/battles/components/Avatar/Avatar";

const Drops = ({
  user,
  total_rounds,
  currentCrate,
}: {
  user: IBattleUser;
  total_rounds: number;
  currentCrate: number;
}) => {
  const won = useMemo(() => {
    if (!user) return [0];
    let wonacc = 0;
    user.drops.forEach((drop, index) => {
      if (index - 1 < currentCrate) {
        wonacc += drop.price;
      }
    });
    return [wonacc.toFixed(2)];
  }, [currentCrate, user]);

  return (
    <div className="drops-content">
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
            user && index - 1 < currentCrate ? user.drops[index] : undefined;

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
