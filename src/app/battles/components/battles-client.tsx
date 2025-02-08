"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { LoadingWrapper } from "@/components/loading-wrapper";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { BATTLES_QUERY_KEYS, SORT_OPTIONS } from "@/features/battles/constants";
import { getActiveBattles } from "@/features/battles/domain";
import type { ICaseBattle, SortOption } from "@/features/battles/types";
import { useSocket } from "@/hooks/useSocket";
import type { APIResponse } from "@/types/api";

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

  useSocket({
    event: "game:battles:update",
    handler: updateBattle,
  });

  useSocket({
    event: "game:battles:create",
    handler: addBattle,
  });

  const sortedBattles = useMemo(() => {
    if (!battles) return [];

    return battles.sort(SORT_OPTIONS[currentSort].sortFunction);
  }, [battles, currentSort]);

  return (
    <div className="w-full flex-col">
      <div className="mb-8 flex w-full items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-10 items-center gap-1.5 rounded bg-dark-secondary px-6 py-1.5 text-sm font-normal text-white shadow-dark-secondary-box">
            <Icons.Battles className="size-3.5 text-gold-main" />
            <span>{sortedBattles.length ?? 0} Battles</span>
          </div>
          <Select
            value={currentSort}
            onValueChange={(value) => setCurrentSort(value as SortOption)}
          >
            <SelectTrigger className="h-10 w-32 max-md:hidden">
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(SORT_OPTIONS).map(([key, { name }]) => (
                <SelectItem key={key} value={key}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size={"icon"}
            className="z-0"
            variant={"secondary"}
            loading={loading}
            onClick={() => refetch()}
          >
            <Icons.Refresh className="size-4" />
          </Button>
          {me ? (
            <Link href="/battles/create">
              <Button className="z-0 w-48 max-md:w-32">Create Battle</Button>
            </Link>
          ) : (
            <Button className="w-48 max-md:w-32" disabled>
              Create Battle
            </Button>
          )}
        </div>
      </div>
      <LoadingWrapper loading={loading}>
        <BattlesList battles={sortedBattles} />
      </LoadingWrapper>
    </div>
  );
}
