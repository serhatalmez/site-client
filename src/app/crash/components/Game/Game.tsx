import React from "react";
import { CrashGameBets } from "@/app/crash/components/Bets";
import { CrashGameScreen } from "@/app/crash/components/Screen";

import "@/app/crash/components/Game/Game.scss";

const CrashGame = () => {
  return (
    <div className={"scoped-class-pages-games-crash-game"}>
      <CrashGameBets />
      <CrashGameScreen />
    </div>
  );
};

export { CrashGame };
