"use client";
import Head from "next/head";

import { History } from "@/app/plinko/components/History";
import { Game } from "@/app/plinko/components/Game";

import "@/app/Plinko/page.scss";

const Plinko = () => {
  return (
    <div className="scoped-class-games-plinko">
      <Head>
        <title>CSGOLD | Plinko</title>
      </Head>

      <div className="game">
        <Game />
        <History />
      </div>
    </div>
  );
};

export default Plinko;
