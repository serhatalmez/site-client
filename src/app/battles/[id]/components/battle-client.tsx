"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useMemo } from "react";
import { twMerge } from "tailwind-merge";

import { socket } from "@/config/socket";
import { ERoomType } from "@/constants/rooms";
// Types and constants
import type { EBattleMode } from "@/features/battles/constants";
import {
  BATTLES_QUERY_KEYS,
  BattleSlots,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import { getBattleWithId } from "@/features/battles/domain";
import { useBattlesStore } from "@/features/battles/store";
import type { IBattleUser, ICase, ICaseBattle } from "@/features/battles/types";
import { useSocket } from "@/hooks/useSocket";
import type { APIResponse } from "@/types/api";
import { getPriceColorKey } from "@/utils/price-to-color";

import { BattleHeader } from "./battle-header";
import Drops from "./drops";
import { Game } from "./game";

const ANIMATION_CONSTANTS = {
  SPIN_DURATION: 10000,
  GOLDENSPIN_DURATION: 23000,
  TIE_BREAKER_DURATION: 8000,
} as const;

interface BattleProps {
  id: string;
  initialData: APIResponse<ICaseBattle>;
}

export const Battle: React.FC<BattleProps> = ({ id, initialData }) => {
  const queryClient = useQueryClient();
  const router = useRouter();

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

  useEffect(() => {
    socket.emit("join_room", {
      roomType: ERoomType.BATTLE,
      value: id,
    });

    return () => {
      socket.emit("leave_room", {
        roomType: ERoomType.BATTLE,
        value: id,
      });
    };
  }, [id]);

  const calculateAmountWon = useCallback(
    (userId: string) => {
      if (!battle) return 0;
      if (!filledDrops) return 0;

      const user = battle.users.find((user) => user.id === userId);

      if (!user) return 0;

      const userDrops = filledDrops[user.seat];

      if (!userDrops) return 0;

      return userDrops.reduce((total, drop) => {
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
      };

      queryClient.setQueryData([BATTLES_QUERY_KEYS.GET_BATTLE_WITH_ID, id], {
        data: newBattle,
        success: true,
      });
    },
  });

  useSocket({
    event: "game:battles:round",
    handler: ({
      id,
      drops,
    }: {
      id: string;
      round: number;
      drops: {
        userId: string;
        itemId: string;
      }[];
    }) => {
      if (!battle) return;

      const newBattle = {
        ...battle,
        users: battle.users.map((user) => ({
          ...user,
          drops: [
            ...user.drops,
            drops.filter((drop) => drop.userId === user.id)[0]?.itemId,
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

  const createSameBattle = () => {
    if (!battle) return;

    useBattlesStore.setState({
      selectedCases: battle.cases || [],
      selectedVersus: battle.playerMode,
      selectedMode: battle.mode as EBattleMode,
      isGoldenSpin: battle.isGoldenSpin,
    });

    router.push(`/battles/create`);
  };

  if (!battle) return null;

  return (
    <div className="main-padding relative flex size-full flex-col items-center gap-4">
      <div
        className={twMerge(
          "w-full flex items-center justify-between gap-4 flex-col",
        )}
      >
        <BattleHeader
          battle={battle}
          currentRound={currentRound}
          totalRounds={totalRounds}
        />
      </div>

      <Game
        drops={filledDrops || []}
        battle={battle}
        createSameBattle={createSameBattle}
      />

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
