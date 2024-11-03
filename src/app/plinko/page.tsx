"use client";

import "@/app/plinko/page.scss";

import { useEffect } from "react";

import { Game } from "@/app/plinko/components/Game";
import { History } from "@/app/plinko/components/History";
import { useAppContext } from "@/contexts/AppContext";
import { PlinkoContextProvider } from "@/contexts/PlinkoContext/PlinkoContext";
import { useSocketContext } from "@/contexts/SocketContext";

const Plinko = () => {
  const { socket } = useSocketContext();
  const { isMobile } = useAppContext();
  useEffect(() => {
    socket.emit("game:plinko:getLastRoundsInfo");
  }, [socket]);

  return (
    <PlinkoContextProvider>
      <div className="scoped-class-games-plinko">
        <Game />
      </div>

      {isMobile && (
        <div className="history">
          <History />
        </div>
      )}
    </PlinkoContextProvider>
  );
};

export default Plinko;
