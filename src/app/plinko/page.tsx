"use client";

import { Game } from "@/app/plinko/components/game";
import { PlinkoInfoModal } from "@/components/modals/plinko-info";
import { PlinkoContextProvider } from "@/contexts/PlinkoContext/PlinkoContext";

const Plinko = () => {
  return (
    <PlinkoContextProvider>
      <PlinkoInfoModal />

      <div className="flex w-full items-center justify-center gap-4 pt-8">
        <Game />
      </div>
    </PlinkoContextProvider>
  );
};

export default Plinko;
