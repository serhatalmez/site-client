"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useMemo, useState } from "react";

import { LoadingWrapper } from "@/components/loading-wrapper";
import { BATTLES_QUERY_KEYS, SORT_OPTIONS } from "@/features/battles/constants";
import { getActiveBattles, getMeBattles } from "@/features/battles/domain";
import type {
  IBattleUser,
  ICaseBattle,
  SortOption,
} from "@/features/battles/types";
import { useSocket } from "@/hooks/useSocket";
import type { APIResponse } from "@/types/api";

import BattlesHeader from "./battles-header";
import { BattlesList } from "./battles-list";

interface BattlesClientProps {
  initialData: APIResponse<ICaseBattle[]>;
}

export function BattlesClient({ initialData }: BattlesClientProps) {
  const queryClient = useQueryClient();

  const [currentSort, setCurrentSort] = useState<SortOption>("LATEST");
  const [activeTab, setActiveTab] = useState(0);

  const {
    data: { data: battles },
    isFetching: loadingActive,
    refetch: refetchActive,
  } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_ACTIVE_BATTLES],
    queryFn: async () => {
      const response = await getActiveBattles();
      return response;
    },
    initialData: initialData,
  });

  const {
    data: historyData,
    isFetching: loadingHistory,
    refetch: refetchHistory,
  } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_BATTLE_HISTORY],
    queryFn: async () => {
      const response = await getMeBattles();
      return response;
    },
    enabled: activeTab === 1,
  });

  const updateBattle = useCallback(
    (battle: ICaseBattle) => {
      queryClient.setQueryData<APIResponse<ICaseBattle[]>>(
        [BATTLES_QUERY_KEYS.GET_ACTIVE_BATTLES],
        (data) => {
          if (!data) return data;

          return {
            ...data,
            data: data.data.map((b) =>
              b.id === battle.id
                ? {
                    ...b,
                    ...battle,
                  }
                : b,
            ),
          };
        },
      );
    },
    [queryClient],
  );

  const addBattle = useCallback(
    (battle: ICaseBattle) => {
      queryClient.setQueryData<APIResponse<ICaseBattle[]>>(
        [BATTLES_QUERY_KEYS.GET_ACTIVE_BATTLES],
        (data) => {
          if (!data) return data;

          return {
            ...data,
            data: [battle, ...data.data],
          };
        },
      );
    },
    [queryClient],
  );

  const addUserToBattle = useCallback(
    (user: IBattleUser) => {
      queryClient.setQueryData<APIResponse<ICaseBattle[]>>(
        [BATTLES_QUERY_KEYS.GET_ACTIVE_BATTLES],
        (data) => {
          if (!data) return data;

          return {
            ...data,
            data: data.data.map((b) =>
              b.id === user.battleId
                ? {
                    ...b,
                    users: [...b.users, user],
                  }
                : b,
            ),
          };
        },
      );
    },
    [queryClient],
  );

  useSocket({
    event: "game:battles:update",
    handler: updateBattle,
  });

  useSocket({
    event: "game:battles:create",
    handler: addBattle,
  });

  useSocket({
    event: "game:battles:join",
    handler: addUserToBattle,
  });

  const sortedBattles = useMemo(() => {
    if (!battles) return [];

    return battles.sort(SORT_OPTIONS[currentSort].sortFunction);
  }, [battles, currentSort]);

  const handleTabChange = (tabIndex: number) => {
    setActiveTab(tabIndex);
  };

  const isLoading = activeTab === 0 ? loadingActive : loadingHistory;

  const refetchData = activeTab === 0 ? refetchActive : refetchHistory;

  const totalCount =
    activeTab === 0
      ? sortedBattles?.length || 0
      : historyData?.data?.length || 0;

  const sortedHistoryBattles = useMemo(() => {
    if (!historyData?.data) return [];

    return [...historyData.data].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [historyData?.data]);

  return (
    <div className="w-full flex-col gap-4">
      <div className="mb-4">
        <BattlesHeader
          totalBattles={totalCount}
          currentSort={currentSort}
          setCurrentSort={setCurrentSort}
          battlesLoading={isLoading}
          refetchBattles={refetchData}
          onTabChange={handleTabChange}
          currentIndex={activeTab}
        />
      </div>

      {activeTab === 0 ? (
        <LoadingWrapper loading={loadingActive}>
          <BattlesList battles={sortedBattles} />
        </LoadingWrapper>
      ) : (
        <LoadingWrapper loading={loadingHistory}>
          {sortedHistoryBattles && sortedHistoryBattles.length > 0 ? (
            <BattlesList battles={sortedHistoryBattles} isHistory={true} />
          ) : (
            <div className="flex h-40 w-full items-center justify-center rounded bg-dark-secondary">
              <div className="text-center text-gray-400">
                No battle history found
              </div>
            </div>
          )}
        </LoadingWrapper>
      )}
    </div>
  );
}
