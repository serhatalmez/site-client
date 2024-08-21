"use client";

import { Header } from "@/app/roulette/components/Header";
import { Game } from "@/app/roulette/components/Game";
import { BetContainer } from "@/app/roulette/components/BetContainer";
import { BetInput } from "@/components/BetInput";

import { RouletteContextProvider } from "@/contexts/RouletteContext/RouletteContext";

import "@/app/roulette/page.scss";
import { useEffect } from "react";
import socket from "@/config/socket";

const Roulette = () => {
  useEffect(() => {
    socket.emit("game:roulette:getLastRoundInfo");
  }, []);

  return (
    <RouletteContextProvider>
      <div className="scoped-class-games-roulette">
        <Header />

        <Game />

        <div className="bet-input-area">
          <BetInput onlyClear={false} type="label" maxAmount={1000} />
        </div>

        <BetContainer />
      </div>
    </RouletteContextProvider>
  );
};

export default Roulette;
