"use client";

import React, { useEffect } from "react";

import { UpgraderFeed } from "@/app/upgrader/components/Feed";
import { UpgraderGame } from "@/app/upgrader/components/Game";
import { InventoryPage } from "@/app/upgrader/components/Market";

import "@/app/upgrader/page.scss";
import { UpgraderContextProvider } from "@/contexts/UpgraderContext/UpgraderContext";
import { useSocketContext } from "@/contexts/SocketContext";

const UpgraderPage: React.FC = () => {
  const { socket } = useSocketContext();

  useEffect(() => {
    socket.emit("game:upgrader:getLastRoundsInfo");
  }, [socket]);

  return (
    <div className="scoped-class-games-upgrader-game">
      <UpgraderFeed />

      <UpgraderGame />

      <InventoryPage />
    </div>
  );
};

const Wrapper = () => {
  return (
    <UpgraderContextProvider>
      <UpgraderPage />
    </UpgraderContextProvider>
  );
};

export default Wrapper;
