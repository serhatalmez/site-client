"use client";
import Head from "next/head";

import { History } from "@/app/plinko/components/History";
import { Game } from "@/app/plinko/components/Game";

import { PlinkoContextProvider } from "@/contexts/PlinkoContext/PlinkoContext";

import "@/app/plinko/page.scss";
import { useEffect } from "react";
import socket from "@/config/socket";

const Plinko = () => {
  useEffect(() => {
    socket.emit("game:plinko:getLastRoundsInfo");
  }, []);

  return (
    <PlinkoContextProvider>
      <div className="scoped-class-games-plinko">
        <div className="game">
          <Game />
          <History />
        </div>
      </div>
    </PlinkoContextProvider>
  );
};

export default Plinko;
