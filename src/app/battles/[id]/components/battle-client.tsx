"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";

import { useServerTime } from "@/features/app/hooks/useServerTime";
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
  const getServerTime = useServerTime();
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

  const [isEnded, setIsEnded] = useState(false);
  const [localCurrentRound, setLocalCurrentRound] = useState(0);

  const setCurrentRound = useBattlesStore((state) => state.setCurrentRound);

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
              foundItem.color = getPriceColorKey(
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

  const roundTimings = useMemo(() => {
    let oldTimings = 0;
    const roundTimings = [];

    if (!battle || !filledDrops) return [];

    for (let roundIndex = 0; roundIndex < totalRounds; roundIndex += 1) {
      const flatCases = battle.cases.reduce<ICase[]>((acc, caseItem) => {
        return acc.concat(Array(caseItem.amount || 1).fill(caseItem));
      }, []);

      const currentCasePrice = flatCases[roundIndex]?.price ?? 0;

      const isGoldenSpin = filledDrops.some(
        (userDrops) => userDrops[roundIndex]?.price >= currentCasePrice * 3,
      );

      if (isGoldenSpin && battle.isGoldenSpin) {
        oldTimings += ANIMATION_CONSTANTS.GOLDENSPIN_DURATION + 1500;
      } else {
        oldTimings += ANIMATION_CONSTANTS.SPIN_DURATION + 1500;
      }

      roundTimings.push(oldTimings);
    }

    if (battle.isTie) {
      roundTimings.push(oldTimings + ANIMATION_CONSTANTS.TIE_BREAKER_DURATION);
    }

    return roundTimings;
  }, [battle, filledDrops, totalRounds]);

  useEffect(() => {
    if (!battle?.timestampCreatedAt) {
      setIsEnded(false);
      setLocalCurrentRound(-1);
      setCurrentRound(-1);
      return;
    }

    const updateRound = () => {
      const elapsedTime = getServerTime() - battle.timestampCreatedAt * 1000;

      const roundNumber = roundTimings.findIndex(
        (roundTiming) => elapsedTime < roundTiming,
      );

      if (roundNumber === -1) {
        setIsEnded(true);
        setLocalCurrentRound(totalRounds - 1);
        setCurrentRound(totalRounds - 1);
        return;
      }

      setLocalCurrentRound(Math.min(roundNumber, totalRounds - 1));
      setCurrentRound(Math.min(roundNumber, totalRounds - 1));

      const nextRoundIn = roundTimings[roundNumber] - elapsedTime;

      if (nextRoundIn > 0) {
        setTimeout(updateRound, nextRoundIn);
      }
    };

    updateRound();
  }, [
    battle?.timestampCreatedAt,
    getServerTime,
    totalRounds,
    battle,
    localCurrentRound,
    roundTimings,
    setCurrentRound,
  ]);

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
          index - 1 < (isEnded ? userDrops.length : localCurrentRound);
        return isDropCountable ? total + drop.price : total;
      }, 0);
    },
    [battle, localCurrentRound, filledDrops, isEnded],
  );

  // Socket connection for real-time updates
  useSocket({
    event: "game:battles:update",
    handler: (updatedBattle: ICaseBattle) => {
      if (updatedBattle.id !== id) return;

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
          isEnded={isEnded}
          currentRound={localCurrentRound}
          totalRounds={totalRounds}
        />
      </div>

      <Game
        drops={filledDrops || []}
        battle={battle}
        currentRound={localCurrentRound}
        isEnded={isEnded}
        createSameBattle={createSameBattle}
      />

      <div className={twMerge("grid w-full gap-4", getGridColumns())}>
        {usersWithSlots.map((user) => (
          <Drops
            key={`drop-section-${user.seat}`}
            user={user}
            drops={filledDrops?.[user.seat] || []}
            totalRounds={totalRounds}
            currentRound={localCurrentRound}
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
