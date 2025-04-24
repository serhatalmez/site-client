"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useCallback, useMemo, useState } from "react";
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
import PlayerStats from "./player-stats";

interface BattleProps {
  id: string;
  initialData: APIResponse<ICaseBattle>;
}

export const Battle: React.FC<BattleProps> = ({ id, initialData }) => {
  const queryClient = useQueryClient();
  useSocketRoom(id, ERoomType.BATTLE);

  // Query hook for battle data
  const {
    data: { data: battle },
  } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_BATTLE_WITH_ID, id],
    queryFn: () => getBattleWithId(id),
    initialData,
  });

  const slots = BattleSlots[battle?.playerMode || EBattlePlayerMode.ONE_V_ONE];

  const [roundEndedId, setRoundEndedId] = useState<number>(0);
  const [isPostGame, setIsPostGame] = useState<boolean>(false);

  const isJackPotPostBattle = useMemo(() => {
    if (!battle) return false;

    if (isPostGame) return true;

    const isJackpotOver =
      battle.mode === "JACKPOT" && battle.state === "FINISHED";

    return isJackpotOver;
  }, [battle, isPostGame]);

  const isCursedMode = useMemo(() => {
    if (!battle) return false;
    return battle.isCrazy;
  }, [battle]);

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

  const totalWinnings = useMemo(() => {
    if (!battle || !filledDrops) return 0;

    return battle.users.reduce((total, user) => {
      const userDrops = filledDrops[user.seat];
      if (!userDrops) return total;

      return (
        total +
        userDrops.reduce((userTotal, drop) => {
          if (!drop) return userTotal;
          return userTotal + drop.price;
        }, 0)
      );
    }, 0);
  }, [battle, filledDrops]);

  const calculateWinningPercentage = useCallback(
    (userId: string) => {
      if (!battle || !filledDrops || totalWinnings === 0) return 0;

      const user = battle.users.find((user) => user.id === userId);
      if (!user) return 0;

      const userDrops = filledDrops[user.seat];
      if (!userDrops) return 0;

      const userTotal = userDrops.reduce((total, drop) => {
        if (!drop) return total;

        return total + drop.price;
      }, 0);

      const totalInvertedValue = Object.values(filledDrops).reduce(
        (acc, item) => {
          if (!item) return acc;

          return (
            acc +
            totalWinnings -
            item.reduce((total, drop) => {
              if (!drop) return total;

              return total + drop.price;
            }, 0)
          );
        },
        0,
      );

      return (
        (isCursedMode || isJackPotPostBattle
          ? (totalWinnings - userTotal) / totalInvertedValue
          : userTotal / totalWinnings) * 100
      );
    },
    [battle, filledDrops, totalWinnings],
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
    event: "game:battles:round:end",
    handler: (roundData: { round: number; id: string }) => {
      setRoundEndedId(roundData.round);
    },
  });

  useSocket({
    event: "game:battles:tie",
    handler: (updatedBattle: ICaseBattle) => {
      if (updatedBattle.id !== id) return;

      const isPostGame = updatedBattle.isPostGame || false;

      if (updatedBattle.isPostGame) {
        setIsPostGame(isPostGame);
      }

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
      [EBattlePlayerMode.ONE_V_ONE]: "grid-cols-2 max-md:grid-cols-2",
      [EBattlePlayerMode.ONE_V_ONE_V_ONE]: "grid-cols-3 max-md:grid-cols-3",
      [EBattlePlayerMode.TWO_V_TWO]: "grid-cols-4 max-md:grid-cols-4",
      [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]:
        "grid-cols-4 max-md:grid-cols-4",
    };

    return columns[battle?.playerMode || EBattlePlayerMode.ONE_V_ONE];
  }, [battle?.playerMode]);

  if (!battle) return null;
  if (!filledDrops) return null;

  return (
    <div className="relative flex size-full flex-col items-center gap-3">
      <div className={twMerge("w-full flex items-center  gap-3 flex-col")}>
        <BattleHeader
          battle={battle}
          currentRound={currentRound}
          totalRounds={totalRounds}
        />
      </div>

      <Game drops={filledDrops || []} battle={battle} />

      <div
        className={twMerge("grid gap-3 w-full max-md:gap-1", getGridColumns())}
      >
        {usersWithSlots &&
          usersWithSlots.map((user) => (
            <PlayerStats
              key={`drop-section-${user.seat}`}
              battle={battle}
              user={user}
              drops={filledDrops?.[user.seat] || []}
              lastRoundId={roundEndedId}
              isPostGame={isJackPotPostBattle}
              seat={user.seat}
              amountWon={
                isJackPotPostBattle
                  ? calculateWinningPercentage(user.id)
                  : calculateAmountWon(user.id)
              }
            />
          ))}
        {usersWithSlots &&
          usersWithSlots.map((user) => (
            <Drops
              key={`drop-section-${user.seat}`}
              battle={battle}
              drops={filledDrops?.[user.seat] || []}
              totalRounds={totalRounds}
              lastRoundId={roundEndedId}
              amountWon={calculateAmountWon(user.id)}
            />
          ))}
      </div>
    </div>
  );
};
