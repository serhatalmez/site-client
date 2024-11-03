"use client";

import "@/app/plinko/components/History/History.scss";

import React from "react";

import { HistoryCard } from "@/app/plinko/components/History/HistoryCard";
import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";

const History = () => {
  const { history } = usePlinkoContext();

  return (
    <div className="scoped-class-pages-games-plinko-history">
      <div className="history-list">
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
    </div>
  );
};

export { History };
