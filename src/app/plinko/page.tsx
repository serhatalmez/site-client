"use client";

import { Game } from "@/app/plinko/components/game";
import { PlinkoContextProvider } from "@/contexts/PlinkoContext/PlinkoContext";

const Plinko = () => {
  return (
    <PlinkoContextProvider>
      <Game />
    </PlinkoContextProvider>
  );
};

export default Plinko;
