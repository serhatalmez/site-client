import { BATTLES_QUERY_KEYS } from "@/features/battles/constants";

interface IChatBattleProps {
  battleId: string;
}

import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { getBattleWithId } from "@/features/battles/domain";
import BattleCursed from "@/icons/battle_cursed.svg";
import BattleGroup from "@/icons/battle_group.svg";
import BattleNormal from "@/icons/battle_normal.svg";
import Coin from "@/icons/coin.svg";

import { Button } from "../ui/button";

const ChatBattles = ({ battleId }: IChatBattleProps) => {
  const [icon, setIcon] = useState<React.ReactNode>(null);
  const [text, setText] = useState<string>("");
  const {
    data: { data: battle } = {},
    isLoading,
    isError,
  } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_BATTLE_WITH_ID, battleId],
    queryFn: () => getBattleWithId(battleId),
  });

  const router = useRouter();
  useEffect(() => {
    if (battle) {
      switch (battle?.mode) {
        case "NORMAL":
          setIcon(<BattleNormal />);
          setText("Normal");
          break;
        case "CURSED":
          setIcon(<BattleCursed />);
          setText("Cursed");
          break;
        case "GROUP":
          setIcon(<BattleGroup />);
          setText("Group");
          break;
      }
    }
  }, [battle]);
  return (
    <div className="bg-gray-main flex flex-wrap justify-center gap-x-1 break-words rounded-md border border-secondary-b p-4 text-sm shadow-neutral">
      {!isLoading && !isError && battle ? (
        <>
          <div className="flex w-full flex-col gap-2">
            <div className="flex w-full items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                {icon}
                <span className="font-medium text-white">{text}</span>
              </div>
              <div className="flex items-center gap-1">
                <Coin />
                <span className="font-medium text-yellow-2">
                  {battle?.joinCost}
                </span>
              </div>
            </div>
            <div className="flex w-full">
              <Button
                className="z-0 w-full"
                onClick={() => router.push(`/battles/${battleId}`)}
              >
                Join Battle
              </Button>
            </div>
          </div>
        </>
      ) : (
        <span className="flex items-center justify-center text-white">
          Invalid Battle
        </span>
      )}
    </div>
  );
};

export { ChatBattles };
