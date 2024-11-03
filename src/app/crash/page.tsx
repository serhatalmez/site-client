"use client";

import "@/app/crash/page.scss";

import Head from "next/head";
import React, { useEffect } from "react";

import { CrashGame } from "@/app/crash/components/Game";
import { CrashHistory } from "@/app/crash/components/History";
import { useAppContext } from "@/contexts/AppContext";
import {
  CrashContextProvider,
  useCrashContext,
} from "@/contexts/CrashContext/CrashContext";
import { useSocketContext } from "@/contexts/SocketContext";

const CrashPage = () => {
  const { socket } = useSocketContext();
  const { round } = useCrashContext();
  const { isMobile } = useAppContext();
  useEffect(() => {
    socket.emit("game:crash:getLastRoundInfo");
  }, [socket]);

  return (
    <>
      <Head>
        <title>CSGOLD | Crash</title>
      </Head>
      <div className="scoped-class-pages-games-crash">
        {round.state && <CrashGame />}
        {!isMobile && <CrashHistory />}
      </div>
    </>
  );
};

const WrappedCrashPage = () => {
  return (
    <CrashContextProvider>
      <CrashPage />
    </CrashContextProvider>
  );
};

export default WrappedCrashPage;
