"use client";

import React, { useEffect } from "react";
import { CrashGame } from "@/app/crash/components/Game";
import { CrashHistory } from "@/app/crash/components/History";
import { CrashContextProvider } from "@/contexts/CrashContext/CrashContext";
import socket from "@/config/socket";

import "@/app/crash/page.scss";
import Head from "next/head";

const CrashPage = () => {
  useEffect(() => {
    socket.emit("game:crash:getLastRoundInfo");
  }, []);

  return (
    <CrashContextProvider>
      <Head>
        <title>CSGOLD | Crash</title>
      </Head>
      <div className="scoped-class-pages-games-crash">
        <CrashGame />
        <CrashHistory />
      </div>
    </CrashContextProvider>
  );
};

export default CrashPage;
