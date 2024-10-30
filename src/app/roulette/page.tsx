"use client";

import Head from "next/head";
import { useEffect } from "react";

import { Header } from "@/app/roulette/components/Header";
import { Game } from "@/app/roulette/components/Game";
import { BetContainer } from "@/app/roulette/components/BetContainer";
import { BetInput } from "@/components/BetInput";

import {
  RouletteContextProvider,
  useRouletteContext,
} from "@/contexts/RouletteContext/RouletteContext";

import "@/app/roulette/page.scss";
import { useSocketContext } from "@/contexts/SocketContext";
import { useAppContext } from "@/contexts/AppContext";

const Roulette = () => {
  const { isMobile } = useAppContext();
  const { socket } = useSocketContext();

  const { betAmount, setBetAmount } = useRouletteContext();

  useEffect(() => {
    socket.emit("game:roulette:getLastRoundInfo");
  }, [socket]);

  return (
    <div className="scoped-class-games-roulette">
      <Head>
        <title>CSGOLD | Roulette</title>
      </Head>

      {!isMobile && <Header />}

      <Game />

      <div className="bet-input-area mt-12">
        <BetInput
          betAmount={betAmount}
          onBetAmountChange={setBetAmount}
          onlyClear={false}
          type="inside_label"
          maxAmount={1000}
        />
      </div>

      {/* <BetContainer /> */}
    </div>
  );
};

const Wrapper = () => {
  return (
    <RouletteContextProvider>
      <Roulette />
    </RouletteContextProvider>
  );
};

export default Wrapper;
