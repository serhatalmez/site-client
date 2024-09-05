"use client";
import Head from "next/head";

import { History } from "@/app/plinko/components/History";
import { Game } from "@/app/plinko/components/Game";

import "@/app/Plinko/page.scss";
import { PlinkoContextProvider } from "@/contexts/PlinkoContext/PlinkoContext";

const Plinko = () => {
  return (
    <PlinkoContextProvider>
      <div className="scoped-class-games-plinko">
        <Head>
          <title>CSGOLD | Plinko</title>
        </Head>

        <div className="game">
          <Game />
          <History />
        </div>
      </div>
    </PlinkoContextProvider>
  );
};

export default Plinko;
