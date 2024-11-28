import Head from "next/head";

import { BetInput } from "@/app/roulette/components/bet-input";
import { BetContainer } from "@/app/roulette/components/BetContainer";
import { Game } from "@/app/roulette/components/Game";
import { Header } from "@/app/roulette/components/Header";
import { RouletteContextProvider } from "@/contexts/RouletteContext/RouletteContext";
import RouletteInfoModal from "@/components/Modals/InfoGame/RoullteInfoCard";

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
