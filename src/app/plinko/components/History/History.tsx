"use client";

import React from "react";

import "@/app/plinko/components/History/History.scss";
import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";
import { HistoryCard } from "@/app/plinko/components/History/HistoryCard";

const History = () => {
  const { history } = usePlinkoContext();

  return (
    <div className="scoped-class-pages-games-plinko-history">
      {history.map((round, index) => {
        return (
          <HistoryCard
            amount={round.amount}
            avatar={round.avatar}
            multiplier={round.multiplier}
            key={`${index}-${Math.random()}`}
          />
        );
      })}
    </div>
  );
};

export { History };
