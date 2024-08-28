"use client";

import React, { useEffect } from "react";

import { UpgraderFeed } from "@/app/upgrader/components/Feed";
import { UpgraderGame } from "@/app/upgrader/components/Game";
import { InventoryPage } from "@/app/upgrader/components/Market";

import "@/app/upgrader/page.scss";
import { UpgraderContextProvider } from "@/contexts/UpgraderContext/UpgraderContext";
import socket from "@/config/socket";

const UpgraderPage: React.FC = () => {
  useEffect(() => {
    socket.emit("game:upgrader:getLastRoundsInfo");
  }, []);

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
