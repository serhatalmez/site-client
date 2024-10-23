"use client";

import React, { useEffect } from "react";

import "@/app/plinko/components/History/History.scss";
import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";
import { HistoryCard } from "@/app/plinko/components/History/HistoryCard";

const History = () => {
  const { history } = usePlinkoContext();

  if (history.length === 0) {
    return (
      <div className="scoped-class-pages-games-plinko-history" style={{ height: '100%' }}>
        <div className="plinko-history-title" style={{height:'6vh'}}>
          <div className="history-tab active">ALL WINS</div>
          <div className="history-tab disabled">TOP WINS</div>
        </div>
        <div className="history-list" style={{ width: '100%', height: '100%' }}>
          <div className="empty-history">No wins yet</div>
        </div>
      </div>
    );
  }

  return (
    <div className="scoped-class-pages-games-plinko-history">
      <div className="plinko-history-title">
        <div className="history-tab active">ALL WINS</div>
        <div className="history-tab disabled">TOP WINS</div>
      </div>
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
