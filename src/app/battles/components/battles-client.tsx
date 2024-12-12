"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

import { LoadingWrapper } from "@/components/loading-wrapper";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { socket } from "@/config/socket";
import { Icons } from "@/constants/icons";
import { BATTLES_QUERY_KEYS, SORT_OPTIONS } from "@/features/battles/constants";
import { getActiveBattles } from "@/features/battles/domain";
import type { ICaseBattle, SortOption } from "@/features/battles/types";
import type { APIResponse } from "@/types/api";

import { BattlesList } from "./battles-list";

interface BattlesClientProps {
  initialData: APIResponse<ICaseBattle[]>;
}

export function BattlesClient({ initialData }: BattlesClientProps) {
  const queryClient = useQueryClient();

  const [currentSort, setCurrentSort] = useState<SortOption>("LATEST");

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
            data: data.data.map((b) => (b.id === battle.id ? battle : b)),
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

  useEffect(() => {
    socket.on("game:battles:update", updateBattle);
    socket.on("game:battles:create", addBattle);

    return () => {
      socket.off("game:battles:update", updateBattle);
      socket.off("game:battles:create", addBattle);
    };
  }, [updateBattle, addBattle]);

  const sortedBattles = useMemo(() => {
    if (!battles) return [];

    return battles.sort(SORT_OPTIONS[currentSort].sortFunction);
  }, [battles, currentSort]);

  return (
    <div>
      <div className="mt-8 flex w-full items-center justify-between">
        <div className="flex items-center gap-2 rounded-md border border-gray-17 bg-dark-secondary px-4 py-1.5 text-base font-normal text-white">
          <Icons.Battles className="size-4 text-primary" />
          <span>{sortedBattles.length ?? 0} Battles</span>
        </div>

        <div className="flex items-center gap-2">
          <Select
            value={currentSort}
            onValueChange={(value) => setCurrentSort(value as SortOption)}
          >
            <SelectTrigger className="h-10 min-w-32 max-md:hidden">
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
          <Link href="/battles/create">
            <Button shadows="gold" className="w-48 max-md:w-32">
              Create Battle
            </Button>
          </Link>
          <Button
            shadows="gold"
            size={"icon"}
            loading={loading}
            onClick={() => refetch()}
          >
            <Icons.Refresh className="size-4" />
          </Button>
        </div>
      </div>
      <div className="my-4 h-px w-full bg-gray-secondary" />
      <LoadingWrapper loading={loading}>
        <BattlesList battles={sortedBattles} />
      </LoadingWrapper>
    </div>
  );
}
