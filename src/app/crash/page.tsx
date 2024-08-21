"use client";

import React, { useEffect, useState, useRef } from "react";
import { CrashGame } from "@/app/crash/components/Game";
import { CrashHistory } from "@/app/crash/components/History";
import { CrashContextProvider } from "@/contexts/CrashContext/CrashContext";
import "@/app/crash/page.scss";
import socket from "@/config/socket";

const CrashPage = () => {
  useEffect(() => {
    socket.emit("game:crash:getLastRoundInfo");
  }, []);

  return (
    <CrashContextProvider>
      <div className="scoped-class-pages-games-crash">
        <CrashGame />
        <CrashHistory />
      </div>
    </CrashContextProvider>
  );
};

export default CrashPage;
