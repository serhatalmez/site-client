"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useCallback, useMemo } from "react";
import { twMerge } from "tailwind-merge";

// Types and constants
import {
  BATTLES_QUERY_KEYS,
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
  // const getServerTime = useServerTime();

  // Query hook for battle data
  const {
    data: { data: battle },
  } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_BATTLE_WITH_ID, id],
    queryFn: () => getBattleWithId(id),
    initialData,
  });

  const slots = battle?.users.length;
  const isEnded = battle?.state === "ended";

  const totalRounds = useMemo(() => {
    if (!battle) return null;

    return battle.cases.reduce((acc, curr) => acc + (curr.amount || 0), 0);
  }, [battle]);

  const currentRound = useMemo(() => {
    return battle?.users[0].drops.length || 0;
  }, [battle?.users]);

  const currentCase = useMemo(() => {
    return battle?.cases[currentRound - 1];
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
    <div className="main-padding mb-36 flex size-full flex-col items-center">
      <BattleHeader
        battle={battle}
        isEnded={isEnded}
        currentRound={currentRound}
        totalRounds={totalRounds}
      />

      <div className="mx-8 mb-3 mt-2 h-0.5 w-full bg-gray-secondary" />

      <BattleSubHeader
        currentCase={currentCase}
        isEnded={isEnded}
        battle={battle}
      />

      {/* {battle && (
        <Game
          id={battle.id.toString()}
          users={battle.users}
          state={battle.state}
          mode={battle.mode}
          slots={slots}
          currentCrate={useCurrentCrate}
          joinPrice={battle.joinCost}
          useRoundElapsedTime={useRoundElapsedTime}
          roundDuration={0}
          drops={filledDrops}
          currentRound={currentRound}
          useIsEnded={isEnded}
          goldenSpin={battle.isGoldenSpin}
          tieBreaker={useIsTieBreaker}
          amountWon={amountWon}
          eosBlockId={battle.eosBlockId}
          tieTeamsIndexes={battle.tieTeamsIndexes}
          isTie={battle.isTie}
          winningTeam={battle.winningTeam}
        />
      )} */}

      <div className={twMerge("mt-4 grid w-full gap-8", getGridColumns())}>
        {usersWithSlots.map((user) => (
          <Drops
            key={`drop-section-${user.seat}`}
            user={user}
            drops={filledDrops?.[user.seat] || []}
            totalRounds={filledDrops?.length || 0}
            currentCase={currentRound - 1}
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
