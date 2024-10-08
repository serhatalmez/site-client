"use client";

import React, { useState } from "react";

import "@/app/plinko/components/History/History.scss";
import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";
import { HistoryCard } from "@/app/plinko/components/History/HistoryCard";

const History = () => {
  const { history } = usePlinkoContext();

  return (
    <div className="scoped-class-pages-games-plinko-history">
      <div className="plinko-history-container">
        <div className={`plinko-history`}>
          <div className="plinko-history-front">
            <div className="plinko-history-content">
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
        </div>
      </div>
    </div>
  );
};

export { History };
