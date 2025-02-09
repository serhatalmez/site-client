"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { LoadingWrapper } from "@/components/loading-wrapper";
import { useAppStore } from "@/features/app/store";
import { BATTLES_QUERY_KEYS, SORT_OPTIONS } from "@/features/battles/constants";
import { getActiveBattles } from "@/features/battles/domain";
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

  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const {
    data: { data: battles },
    isFetching: loading,
    refetch,
  } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_ACTIVE_BATTLES],
    queryFn: async () => {
      const response = await getActiveBattles();
      return response;
    },
    initialData: initialData,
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

  return (
    <div className="w-full flex-col gap-4">
      <div className="mb-4">
        <BattlesHeader
          totalBattles={sortedBattles.length}
          currentSort={currentSort}
          setCurrentSort={setCurrentSort}
          battlesLoading={loading}
          refetchBattles={refetch}
        />
      </div>

      <LoadingWrapper loading={loading}>
        <BattlesList battles={sortedBattles} />
      </LoadingWrapper>
    </div>
  );
}
