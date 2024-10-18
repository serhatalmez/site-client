"use client";

import { History } from "@/app/plinko/components/History";
import { Game } from "@/app/plinko/components/Game";

import { PlinkoContextProvider } from "@/contexts/PlinkoContext/PlinkoContext";

import "@/app/plinko/page.scss";
import { useEffect } from "react";
import { useSocketContext } from "@/contexts/SocketContext";

const Plinko = () => {
  const { socket } = useSocketContext();

  useEffect(() => {
    socket.emit("game:plinko:getLastRoundsInfo");
  }, [socket]);

  return (
    <PlinkoContextProvider>
      <div className="scoped-class-games-plinko">
        <Game />
        <div className="history">
          <History />
        </div>
      </div>
    </PlinkoContextProvider>
  );
};

export default Plinko;
