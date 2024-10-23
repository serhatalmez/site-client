import React from "react";
import { CrashGameBets } from "@/app/crash/components/Bets";
import { CrashGameScreen } from "@/app/crash/components/Screen";

import "@/app/crash/components/Game/Game.scss";
import { useAppContext } from "@/contexts/AppContext";

const CrashGame = () => {
  const { isMobile } = useAppContext();
  return (
    <div className={"scoped-class-pages-games-crash-game"}>
      {!isMobile ? (
        <>
          <CrashGameBets />
          <CrashGameScreen />
        </>
      ) : (
        <>
          <CrashGameScreen />
          <CrashGameBets />
        </>
      )}
    </div>
  );
};

export { CrashGame };
