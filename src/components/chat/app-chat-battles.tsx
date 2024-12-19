import {
  BattlePlayerModeTexts,
  BATTLES_QUERY_KEYS,
} from "@/features/battles/constants";

interface IChatBattleProps {
  battleId: string;
}

import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { BattleModeBadge } from "@/app/battles/[id]/components/battle-mode-badge";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { getBattleWithId } from "@/features/battles/domain";

const ChatBattles = ({ battleId }: IChatBattleProps) => {
  const {
    data: { data: battle } = {},
    isLoading,
    isError,
  } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_BATTLE_WITH_ID, battleId],
    queryFn: () => getBattleWithId(battleId),
  });

  const router = useRouter();

  return (
    <div className="flex w-full flex-col items-center gap-2 rounded-md border border-gray-b bg-gray-secondary py-2">
      {!isLoading && !isError && battle ? (
        <>
          <div className="flex w-full items-center justify-between px-2">
            <BattleModeBadge mode={battle?.mode} />
            <span className="pr-2 text-right text-white/50">
              {battle.cases.length} Cases
            </span>
          </div>
          <div className="h-px w-full bg-gray-b"></div>
          <div className="flex w-full items-center justify-between p-1 px-4">
            <div className="flex items-center gap-2">
              <Icons.Coin />
              {battle.isFunded ? (
                <span className="text-white/50">Free</span>
              ) : (
                <span className="text-white/50">{battle.joinCost}</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Icons.Battles />
              <span className="text-white/50">
                {BattlePlayerModeTexts[battle.playerMode]}
              </span>
            </div>
          </div>
          <div className="flex w-full items-center gap-2 px-2">
            <Button
              className="w-full"
              onClick={() => router.push(`/battles/${battle.id}`)}
            >
              View Battle
            </Button>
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

export { ChatBattles };
