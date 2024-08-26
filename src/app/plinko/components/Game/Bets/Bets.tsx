import React, { useState } from "react";

import { BetInput } from "@/components/BetInput";
import { Button } from "@/components/Button";

import "@/app/plinko/components/Game/Bets/Bets.scss";

const Bets = () => {
  const [betAmount, setBetAmount] = useState<number>(0);

  const placeBet = () => {
    console.log("Bet placed with amount:", betAmount);
  };

  return (
    <div className="scoped-class-plinko-bets">
      <div className="scoped-class-plinko-bets-top">
        <BetInput
          betAmount={betAmount}
          onBetAmountChange={setBetAmount}
          type="label"
          disableExtraButtons={true}
          plinkoButtons={true}
        />
      </div>
      <div className="scoped-class-plinko-bets-bottom">
        <Button onClick={placeBet} type="roulette-black">
          PLACE BET
        </Button>
      </div>
    </div>
  );
};

export { Bets };
