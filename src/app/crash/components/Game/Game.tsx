import React from "react";
import Bets from "@/app/crash/components/Bets/Bets";
import Screen from "@/app/crash/components/Screen/Screen";

import "@/app/crash/components/Game/Game.scss";

const CrashGame = () => {
  return (
    <div className={"scoped-class-pages-games-crash-game"}>
      <Bets />
      <Screen />
    </div>
  );
};

export default CrashGame;
