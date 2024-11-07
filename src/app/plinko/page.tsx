"use client";

import { History } from "@/app/plinko/components/History";
import { Game } from "@/app/plinko/components/Game";

import { PlinkoContextProvider } from "@/contexts/PlinkoContext/PlinkoContext";

import "@/app/plinko/page.scss";
import { useEffect } from "react";
import { useSocketContext } from "@/contexts/SocketContext";
import { useAppContext } from "@/contexts/AppContext";

const Plinko = () => {
  const { socket } = useSocketContext();
  const { isMobile } = useAppContext();
  useEffect(() => {
    socket.emit("game:plinko:getLastRoundsInfo");
  }, [socket]);

  return (
    <PlinkoContextProvider>
      <div
        style={{
          fontSize: "100px",
          justifyContent: "center",
          display: "flex",
          alignItems: "center",
          minHeight: "1000px",
          color: "#F6C358",
        }}
      >
        IN MAINTENANCE
      </div>
      {/* <div className="scoped-class-games-plinko">
        <Game />
      </div>

      {isMobile && (
        <div className="history">
          <History />
        </div>
      )} */}
    </PlinkoContextProvider>
  );
};

export default Plinko;
