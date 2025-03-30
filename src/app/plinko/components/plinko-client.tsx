"use client";

import { Game } from "@/app/plinko/components/game";
import { PlinkoContextProvider } from "@/contexts/PlinkoContext/PlinkoContext";

const PlinkoClient = () => {
  return (
    <PlinkoContextProvider>
      <div className="main-padding relative w-full">
        <div className="mx-auto w-full">
          <Game />
        </div>
      </div>
    </PlinkoContextProvider>
  );
};

export default PlinkoClient;
