import GameHeader from "@/components/game-header";
import { useAppStore } from "@/features/app/store";
import { GameType } from "@/features/site/types";

import { useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { DiceBetContainer } from "./dice-bet-container";
import DiceGame from "./dice-game";

const DiceClient = () => {
  const [localBetAmount, setLocalBetAmount] = useState<number>(0);
  const [isActiveGame, setIsActiveGame] = useState<boolean>(false);
  const [percentage, setPercentage] = useState<number>(50);
  const [multiplier, setMultiplier] = useState<number>(2);
  const [winChance, setWinChance] = useState<number>(49.5);
  const { serverInfo, houseEdge, me } = useAppStore(
    useShallow((state) => ({
      serverInfo: state.serverInfo,
      me: state.me,
      houseEdge: state.houseEdge,
    })),
  );

  const inputDisabled = useMemo(() => {
    return !me || !serverInfo || isActiveGame;
  }, [me, serverInfo, isActiveGame]);

  const handleRoll = (rollType: 'over' | 'under') => {
    console.log(`Rolling ${rollType} ${percentage.toFixed(2)}`);
    // TODO: Implement dice roll logic here
    // This should trigger the actual game logic/API call
  };

  return (
    <div className="relative flex w-full flex-col gap-3 transition-all">
      <GameHeader game={GameType.DICE} />

      <div className="flex w-full bg-themeC-4 h-[500px] rounded-xl overflow-hidden">
        <DiceBetContainer
          onPlaceBet={() => {}}
          inputDisabled={inputDisabled}
          placeBetDisabled={isActiveGame}
          localBetAmount={localBetAmount}
          setLocalBetAmount={setLocalBetAmount}
          percentage={percentage}
        />
        <DiceGame
          percentage={percentage}
          setPercentage={setPercentage}
          winChance={winChance}
          setWinChance={setWinChance}
          multiplier={multiplier}
          setMultiplier={setMultiplier}
          onRoll={handleRoll}
        />
      </div>
    </div>
  );
};

export default DiceClient;
