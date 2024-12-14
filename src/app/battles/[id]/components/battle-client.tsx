"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useCallback, useMemo } from "react";
import { twMerge } from "tailwind-merge";

import { useServerTime } from "@/features/app/hooks/useServerTime";
// Types and constants
import {
  BATTLES_QUERY_KEYS,
  BattleSlots,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import { getBattleWithId } from "@/features/battles/domain";
import type { IBattleUser, ICaseBattle } from "@/features/battles/types";
import { useSocket } from "@/hooks/useSocket";
import type { APIResponse } from "@/types/api";
import { getPriceColor } from "@/utils/price-to-color";

import { BattleHeader } from "./battle-header";
import { BattleSubHeader } from "./battle-subheader";
import Drops from "./drops";
import { Game } from "./game";

const ANIMATION_CONSTANTS = {
  SPIN_DURATION: 10000,
  ADDITIONAL_SPIN_DURATION: 20000,
} as const;

interface BattleProps {
  id: string;
  initialData: APIResponse<ICaseBattle>;
}

export const Battle: React.FC<BattleProps> = ({ id, initialData }) => {
  const queryClient = useQueryClient();
  const getServerTime = useServerTime();

  // Query hook for battle data
  const {
    data: { data: battle },
  } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_BATTLE_WITH_ID, id],
    queryFn: () => getBattleWithId(id),
    initialData,
  });

  const slots = BattleSlots[battle?.playerMode || EBattlePlayerMode.ONE_V_ONE];
  const isEnded = battle?.state === "ended";

  const totalRounds = useMemo(() => {
    if (!battle) return 0;

    return battle.cases.reduce((acc, curr) => acc + (curr.amount || 0), 0);
  }, [battle]);

  // calculate current round based on server time and battle start time

  const currentRound = useMemo(() => {
    if (!battle) return 0;
    if (!battle.timestampCreatedAt) return totalRounds;

    const elapsedTime = getServerTime() - battle.timestampCreatedAt * 1000;

    if (elapsedTime < 0) return 0;

    return Math.min(
      Math.floor(
        elapsedTime / (ANIMATION_CONSTANTS.SPIN_DURATION * totalRounds),
      ),
      totalRounds,
    );
  }, [battle, getServerTime, totalRounds]);

  const currentCase = useMemo(() => {
    return battle?.cases[currentRound - 1] || null;
  }, [battle?.cases, currentRound]);

  const filledDrops = useMemo(() => {
    if (!battle) return null;

    const finalDrops = battle.users
      .sort((a, b) => a.seat - b.seat)
      .map((user) => {
        const userDrops = user.drops.map((dropId) => {
          for (const currentCase of battle.cases) {
            const foundItem = currentCase.skins.find(
              (item) => item.id === dropId,
            );

            if (foundItem) {
              foundItem.color = getPriceColor(
                foundItem.price,
                currentCase.skins,
              );

              return foundItem;
            }
          }

          return battle.cases[0].skins[0];
        });

        return userDrops;
      });

    return finalDrops;
  }, [battle]);

  const calculateAmountWon = useCallback(
    (userId: string) => {
      if (!battle) return 0;
      if (!filledDrops) return 0;

      const user = battle.users.find((user) => user.id === userId);

      if (!user) return 0;

      const userDrops = filledDrops[user.seat];

      if (!userDrops) return 0;

      return userDrops.reduce((total, drop, index) => {
        const isDropCountable =
          index - 1 < (isEnded ? userDrops.length : currentRound);
        return isDropCountable ? total + drop.price : total;
      }, 0);
    },
    [battle, currentRound, filledDrops, isEnded],
  );

  // Socket connection for real-time updates
  useSocket({
    event: "game:battles:update",
    handler: (updatedBattle: ICaseBattle) => {
      queryClient.setQueryData([BATTLES_QUERY_KEYS.GET_BATTLE_WITH_ID, id], {
        data: updatedBattle,
        success: true,
      });
    },
  });

  // User slot arrangement
  const usersWithSlots = useMemo(() => {
    if (!battle) return [];

    const order = {
      [EBattlePlayerMode.ONE_V_ONE]: [0, 1],
      [EBattlePlayerMode.ONE_V_ONE_V_ONE]: [0, 1, 2],
      [EBattlePlayerMode.TWO_V_TWO]: [0, 2, 1, 3],
      [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: [0, 2, 1, 3],
    };

    return Array.from({ length: slots || 0 }, (_, index) => {
      const seatOrder = order[battle?.playerMode];

      const targetSeat = seatOrder ? seatOrder[index] : index;

      return (
        battle?.users.find((user) => user.seat === targetSeat) || {
          id: `empty-${targetSeat}`,
          seat: targetSeat,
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

  if (!battle) return null;

  return (
    <div className="main-padding relative flex size-full flex-col items-center gap-4 pb-8 pt-4">
      <div
        className={twMerge(
          "w-full flex items-center justify-between gap-2 flex-col bg-gray-main px-4 py-2 rounded-md border-gray-b",
        )}
      >
        <BattleHeader
          battle={battle}
          isEnded={isEnded}
          currentRound={currentRound}
          totalRounds={totalRounds}
        />

        <BattleSubHeader currentCase={currentCase} battle={battle} />
      </div>

      <Game
        users={battle.users}
        currentCase={currentCase}
        drops={filledDrops || []}
        battle={battle}
        currentRound={currentRound}
        amountWon={2}
        tieBreaker={false}
        tieTeamsIndexes={battle.tieTeamsIndexes}
        winningTeam={battle.winningTeam}
      />

      <div className={twMerge("grid w-full gap-4", getGridColumns())}>
        {usersWithSlots.map((user) => (
          <Drops
            key={`drop-section-${user.seat}`}
            user={user}
            drops={filledDrops?.[user.seat] || []}
            totalRounds={totalRounds}
            currentRound={currentRound}
            isEnded={isEnded}
            seat={user.seat}
            amountWon={calculateAmountWon(user.id)}
            className={twMerge(
              (battle.playerMode === EBattlePlayerMode.TWO_V_TWO ||
                battle.playerMode ===
                  EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE) &&
                `order-${user.seat}`,
            )}
          />
        ))}
      </div>
    </div>
  );
};
