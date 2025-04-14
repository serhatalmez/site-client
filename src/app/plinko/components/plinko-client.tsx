"use client";

import { Game } from "@/app/plinko/components/game";

const PlinkoClient = () => {
  return (
    <div className="main-padding relative w-full">
      <div className="mx-auto w-full">
        <Game />
      </div>
    </div>
  );
};

export default PlinkoClient;
