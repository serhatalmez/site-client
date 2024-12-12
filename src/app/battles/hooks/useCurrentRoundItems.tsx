import { useMemo } from "react";

import type { IBattleUser, ICaseSkin } from "@/features/battles/types";

export const useCurrentRoundItems = (
  drops: ICaseSkin[][],
  currentRound: number,
  users: IBattleUser[],
) => {
  const userItems = useMemo(() => {
    if (currentRound < 0) return [];

    return users.map((user) => drops[user.seat]?.[currentRound] || []);
  }, [drops, currentRound, users]);

  return { userItems };
};
