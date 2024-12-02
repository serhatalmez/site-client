"use client";

import { Game } from "@/app/plinko/components/Game";
import { PlinkoInfoModal } from "@/components/Modals/InfoGame/PlinkoInfoCard";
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
