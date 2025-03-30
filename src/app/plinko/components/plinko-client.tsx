"use client";

import { Game } from "@/app/plinko/components/game";
import { PlinkoContextProvider } from "@/contexts/PlinkoContext/PlinkoContext";

const PlinkoClient = () => {
  return (
    <PlinkoContextProvider>
      <div className="flex w-full items-center justify-center gap-4">
        <Game />
      </div>
    </PlinkoContextProvider>
  );
};

export default PlinkoClient;
