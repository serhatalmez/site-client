import React, { useState } from "react";

import "@/app/plinko/components/History/History.scss";

const History = () => {
  const [selected, setSelected] = useState<"all" | "top">("all");
  const [isFlipped, setIsFlipped] = useState(false);

  const flipCard = (type: "all" | "top") => {
    setIsFlipped(!isFlipped);

    setTimeout(() => {
      setSelected(type);
    }, 300);
  };

  return (
    <div className="scoped-class-pages-games-plinko-history">
      <div className="plinko-history-navigation">
        <div
          className={selected === "all" ? "selected" : ""}
          onClick={() => flipCard("all")}
        >
          ALL BETS
        </div>
        <div
          className={selected === "top" ? "selected" : ""}
          onClick={() => flipCard("top")}
        >
          TOP BETS
        </div>
        <div className={`glider ${selected === "top" ? "right" : ""}`}></div>
      </div>
      <div className="plinko-history-container">
        <div className={`plinko-history ${isFlipped ? "flip-card" : ""}`}>
          <div className="plinko-history-front">
            <div className="plinko-history-content"></div>
          </div>
          <div className="plinko-history-back">
            <div className="plinko-history-content"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { History };
