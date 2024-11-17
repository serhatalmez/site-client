import Head from "next/head";

import { BetInput } from "@/app/roulette/components/bet-input";
import { BetContainer } from "@/app/roulette/components/BetContainer";
import { Game } from "@/app/roulette/components/Game";
import { Header } from "@/app/roulette/components/Header";
import { RouletteContextProvider } from "@/contexts/RouletteContext/RouletteContext";

const Roulette = () => {
  return (
    <div className="mt-8">
      <Head>
        <title>CSGOLD | Roulette</title>
      </Head>

      <Header />

      <Game />

      <BetInput />

      <BetContainer />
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
