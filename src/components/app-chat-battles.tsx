import {
  BattlePlayerModeTexts,
  EBattlePlayerMode,
} from "@/features/battles/constants";

interface IChatBattleProps {
  battleId: string;
}
import { useEffect, useState } from "react";

import { BattleModeBadge } from "@/app/battles/components/battle-mode-badge";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import {
  BattleContextProvider,
  useBattleContext,
} from "@/contexts/BattleContext";
import type { ICase } from "@/features/battles/types";
const ChatBattles = ({ battleId }: IChatBattleProps) => {
  const { getBattle } = useBattleContext();
  const [validBattle, setValidBattle] = useState(false);
  const [gameMode, setGameMode] = useState("");
  const [price, setPrice] = useState(0);
  const [rounds, setRounds] = useState<number>(0);
  const [playerMode, setPlayerMode] = useState<EBattlePlayerMode>(
    EBattlePlayerMode.ONE_V_ONE_V_ONE,
  );
  useEffect(() => {
    getBattle(battleId).then((battle) => {
      if (battle) {
        setValidBattle(true);
        setGameMode(battle.mode);
        setPrice(battle.joinCost);
        // for each battle.cases add amount to rounds
        let totalRounds = 0;
        battle.cases.forEach((c: ICase) => {
          totalRounds += c.amount || 0;
        });
        setRounds(totalRounds);
        setPlayerMode(battle.playerMode);
      }
    });
  }, [battleId, getBattle]);

  return (
    <div className="flex w-full flex-col items-center gap-2 rounded-md border border-gray-17 bg-gray-secondary py-2">
      {validBattle ? (
        <>
          <div className="flex w-full items-center justify-between">
            <BattleModeBadge mode={gameMode} />
            <span className="pr-2 text-right text-white/50">
              {rounds} Rounds
            </span>
          </div>
          <div className="h-px w-full bg-gray-b"></div>
          <div className="flex w-full items-center justify-between p-1 px-2">
            <div className="flex items-center gap-2">
              <Icons.Coin />
              <span className="text-white/50">{price}</span>
            </div>
            <div className="flex items-center gap-2">
              <Icons.Battles />
              <span className="text-white/50">
                {BattlePlayerModeTexts[playerMode]}
              </span>
            </div>
          </div>
          <div className="flex w-full items-center gap-2 px-2">
            <Button className="w-full">View Battle</Button>
          </div>
        </>
      ) : (
        <span className="flex items-center justify-center text-white/50">
          Invalid Battle
        </span>
      )}
    </div>
  );
};

const ChatBattlesWrapper = ({ battleId }: IChatBattleProps) => {
  return (
    <BattleContextProvider>
      <ChatBattles battleId={battleId} />
    </BattleContextProvider>
  );
};

export { ChatBattlesWrapper };
