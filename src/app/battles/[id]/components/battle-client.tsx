"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useCallback, useMemo } from "react";
import { twMerge } from "tailwind-merge";

import { ERoomType } from "@/constants/rooms";
import {
  BATTLES_QUERY_KEYS,
  BattleSlots,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import { getBattleWithId } from "@/features/battles/domain";
import type { IBattleUser, ICase, ICaseBattle } from "@/features/battles/types";
import { useSocket } from "@/hooks/useSocket";
import { useSocketRoom } from "@/hooks/useSocketRoom";
import type { APIResponse } from "@/types/api";
import { getPriceColorKey } from "@/utils/price-to-color";

import { BattleHeader } from "./battle-header";
import Drops from "./drops";
import { Game } from "./game";
import { GameTie } from "./game-tie";

interface BattleProps {
  id: string;
  initialData: APIResponse<ICaseBattle>;
}

export const Battle: React.FC<BattleProps> = ({ id, initialData }) => {
  const queryClient = useQueryClient();

  // Query hook for battle data
  const {
    data: { data: battle },
  } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_BATTLE_WITH_ID, id],
    queryFn: () => getBattleWithId(id),
    initialData,
  });

  const slots = BattleSlots[battle?.playerMode || EBattlePlayerMode.ONE_V_ONE];

  const totalRounds = useMemo(() => {
    if (!battle) return 0;
    return battle.cases.reduce((acc, curr) => acc + (curr.amount || 0), 0);
  }, [battle]);

  const currentRound = useMemo(() => {
    if (!battle) return 0;
    return battle.users[0].drops.length - 1;
  }, [battle]);

  const filledDrops = useMemo(() => {
    if (!battle) return null;

    const finalDrops = battle.users
      .sort((a, b) => a.seat - b.seat)
      .map((user) => {
        const userDrops = user.drops.map((dropId, index) => {
          const flatCases = battle.cases.reduce<ICase[]>((acc, caseItem) => {
            return acc.concat(Array(caseItem.amount || 1).fill(caseItem));
          }, []);

          const currentCase = flatCases[index];

          const foundItem = currentCase.skins.find(
            (item) => item.id === dropId,
          );

          if (!foundItem) return currentCase.skins[0];

          foundItem.color = getPriceColorKey(
            foundItem.price,
            currentCase.skins,
          );

          return foundItem;
        });

        return userDrops;
      });

    return finalDrops;
  }, [battle]);

  useSocketRoom(id, ERoomType.BATTLE);

  const calculateAmountWon = useCallback(
    (userId: string) => {
      if (!battle) return 0;
      if (!filledDrops) return 0;

      const user = battle.users.find((user) => user.id === userId);

      if (!user) return 0;

      const userDrops = filledDrops[user.seat];

      if (!userDrops) return 0;

      return userDrops.reduce((total, drop) => {
        if (!drop) return 0;
        return total + drop.price;
      }, 0);
    },
    [battle, filledDrops],
  );

  // Socket connection for real-time updates
  useSocket({
    event: "game:battles:update",
    handler: (updatedBattle: ICaseBattle) => {
      if (updatedBattle.id !== id) return;

      const newBattle = {
        ...battle,
        ...updatedBattle,
        spin: false,
      };

      queryClient.setQueryData([BATTLES_QUERY_KEYS.GET_BATTLE_WITH_ID, id], {
        data: newBattle,
        success: true,
      });
    },
  });

  useSocket({
    event: "game:battles:round",
    handler: (roundData: {
      id: string;
      round: number;
      drops: {
        userId: string;
        itemId: string;
      }[];
      duration: number;
    }) => {
      if (!battle) return;
      if (roundData.id !== id) return;

      const newBattle = {
        ...battle,
        spin: true,
        duration: roundData.duration,
        users: battle.users.map((user) => ({
          ...user,
          drops: [
            ...user.drops,
            roundData.drops.filter((drop) => drop.userId === user.id)[0]
              ?.itemId,
          ],
        })),
      };

      queryClient.setQueryData([BATTLES_QUERY_KEYS.GET_BATTLE_WITH_ID, id], {
        data: newBattle,
        success: true,
      });
    },
  });

  useSocket({
    event: "game:battles:join",
    handler: (user: IBattleUser) => {
      if (!battle) return;

      if (user.battleId !== id) return;

      const newBattle = {
        ...battle,
        users: [...battle.users, user],
      };

      queryClient.setQueryData([BATTLES_QUERY_KEYS.GET_BATTLE_WITH_ID, id], {
        data: newBattle,
        success: true,
      });
    },
  });

  // User slot arrangement
  const usersWithSlots = useMemo(() => {
    if (!battle) return [];

    return Array.from({ length: slots || 0 }, (_, index) => {
      return (
        battle?.users.find((user) => user.seat === index) || {
          id: `empty-${index}`,
          seat: index,
        }
      );
    }) as IBattleUser[];
  }, [battle, slots]);

  // Grid columns based on player mode
  const getGridColumns = useCallback(() => {
    const columns = {
      [EBattlePlayerMode.ONE_V_ONE]: "grid-cols-2 max-md:grid-cols-1",
      [EBattlePlayerMode.ONE_V_ONE_V_ONE]: "grid-cols-3 max-md:grid-cols-1",
      [EBattlePlayerMode.TWO_V_TWO]: "grid-cols-4 max-md:grid-cols-1",
      [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]:
        "grid-cols-4 max-md:grid-cols-1",
    };

    return columns[battle?.playerMode || EBattlePlayerMode.ONE_V_ONE];
  }, [battle?.playerMode]);

  const getTieBreakerUsers = useCallback(() => {
    const tieUsers = battle?.users.filter((user) =>
      battle.tieTeamsIndexes.includes(user.team),
    );

    return tieUsers || [];
  }, [battle]);

  if (!battle) return null;
  if (!filledDrops) return null;

  return (
    <div className="main-padding relative flex size-full flex-col items-center gap-4">
      <div
        className={twMerge(
          "w-full flex items-center justify-between gap-3 flex-col",
        )}
      >
        <BattleHeader
          battle={battle}
          currentRound={currentRound}
          totalRounds={totalRounds}
        />
      </div>
      {battle.isTie && (
        <GameTie
          users={getTieBreakerUsers()}
          winners={battle.winners.winningTeamUsers}
          seed={battle.id + battle.publicSeed}
        />
      )}
      <Game drops={filledDrops || []} battle={battle} />

      <div className={twMerge("grid w-full gap-4", getGridColumns())}>
        {usersWithSlots.map((user) => (
          <Drops
            key={`drop-section-${user.seat}`}
            battle={battle}
            user={user}
            drops={filledDrops?.[user.seat] || []}
            totalRounds={totalRounds}
            seat={user.seat}
            amountWon={calculateAmountWon(user.id)}
          />
        ))}
      </div>
    </div>
  );
};
