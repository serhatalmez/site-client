"use client";

import { useEffect } from "react";

import { Game } from "@/app/plinko/components/Game";
import { History } from "@/app/plinko/components/History";
import { PlinkoInfoModal } from "@/components/Modals/InfoGame/PlinkoInfoCard";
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
      <PlinkoInfoModal />

      <div className="flex w-full items-center justify-center gap-4 pt-8">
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
