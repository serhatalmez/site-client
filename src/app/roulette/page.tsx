import Head from "next/head";

import { BetContainer } from "@/app/roulette/components/bet-container";
import { BetInput } from "@/app/roulette/components/bet-input";
import { Game } from "@/app/roulette/components/game";
import { Header } from "@/app/roulette/components/header";
import RouletteInfoModal from "@/components/modals/roulette-info-card";
import { RouletteContextProvider } from "@/contexts/RouletteContext/RouletteContext";

const Roulette = () => {
  return (
    <div className="flex w-full justify-center">
      <div className="main-padding mt-8 w-full">
        <Head>
          <title>CSGOLD | Roulette</title>
        </Head>

        <Header />

        <Game />

        <BetInput />

        <BetContainer />
      </div>
    </div>
  );
};

const Wrapper = () => {
  return (
    <RouletteContextProvider>
      <RouletteInfoModal />
      <Roulette />
    </RouletteContextProvider>
  );
};

export default Wrapper;
