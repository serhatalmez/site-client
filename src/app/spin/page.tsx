import { BetContainer } from "@/app/spin/components/bet-container";
import { BetInput } from "@/app/spin/components/bet-input";
import { Game } from "@/app/spin/components/game";
import { Header } from "@/app/spin/components/header";
import RouletteInfoModal from "@/components/modals/roulette-info-card";
import { RouletteContextProvider } from "@/contexts/RouletteContext/RouletteContext";

const Roulette = () => {
  return (
    <div className="flex w-full justify-center">
      <div className="main-padding w-full">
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
