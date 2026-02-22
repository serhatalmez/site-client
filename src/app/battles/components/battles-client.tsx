"use client";

import { Trans } from "@lingui/react/macro";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  BATTLE_LIST_SORT_OPTIONS,
  BATTLES_QUERY_KEYS,
} from "@/features/battles/constants";
import { getActiveBattles, getMeBattles } from "@/features/battles/domain";
import type {
  CaseBattleInterface,
  DetailedBattleUserInterface,
} from "@/features/battles/types";
import { useSocket } from "@/hooks/useSocket";
import { useJoinRoom } from "@/hooks/useSocketRoom";
import type { APIResponse } from "@/types/api";
import { getPaginationRange } from "@/utils/pagination";

import BattlesHeader from "./battles-header";
import { BattlesList } from "./battles-list";
import Loading from "@/app/loading";
import { socket } from "@/config/socket";
import { ERoomType } from "@/features/app/constants/rooms";

export function BattlesClient() {
  const queryClient = useQueryClient();

  const [currentSort, setCurrentSort] =
    useState<keyof typeof BATTLE_LIST_SORT_OPTIONS>("LATEST");
  const [activeTab, setActiveTab] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  useJoinRoom("case");

  useEffect(() => {
    socket.emit("join_room", {
      roomType: ERoomType.SERVICE,
      value: "case",
    });

    return () => {
      socket.emit("leave_room", {
        roomType: ERoomType.SERVICE,
        value: "case",
      });
    };
  }, []);

  const getSortParams = (
    sortOption: keyof typeof BATTLE_LIST_SORT_OPTIONS,
  ): { sortBy: string; sortType: "asc" | "desc" } => {
    switch (sortOption) {
      case "LATEST":
        return { sortBy: "createdAt", sortType: "desc" };
      case "OLDEST":
        return { sortBy: "createdAt", sortType: "asc" };
      case "PRICE_DESC":
        return { sortBy: "joinCost", sortType: "desc" };
      case "PRICE_ASC":
        return { sortBy: "joinCost", sortType: "asc" };
      default:
        return { sortBy: "createdAt", sortType: "desc" };
    }
  };

  const sortParams = getSortParams(currentSort);

  const { data, isFetching: loadingActive } = useQuery({
    queryKey: [
      BATTLES_QUERY_KEYS.GET_ACTIVE_BATTLES,
      sortParams.sortBy,
      sortParams.sortType,
    ],
    queryFn: async () => {
      return await getActiveBattles(sortParams.sortBy, sortParams.sortType);
    },
  });

  const { data: historyData, isFetching: loadingHistory } = useQuery({
    queryKey: [
      BATTLES_QUERY_KEYS.GET_BATTLE_HISTORY,
      page,
      pageSize,
      sortParams.sortBy,
      sortParams.sortType,
    ],
    queryFn: async () => {
      return await getMeBattles(
        page - 1,
        pageSize,
        sortParams.sortBy,
        sortParams.sortType,
      );
    },
    // enabled: activeTab === 1,
  });

  const updateBattle = useCallback(
    (battle: CaseBattleInterface) => {
      queryClient.setQueryData<APIResponse<CaseBattleInterface[]>>(
        [
          BATTLES_QUERY_KEYS.GET_ACTIVE_BATTLES,
          sortParams.sortBy,
          sortParams.sortType,
        ],
        (data) => {
          if (!data || !data.data) return data;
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
    [queryClient, sortParams.sortBy, sortParams.sortType],
  );

  const addBattle = useCallback(
    (battle: CaseBattleInterface) => {
      queryClient.setQueryData<APIResponse<CaseBattleInterface[]>>(
        [
          BATTLES_QUERY_KEYS.GET_ACTIVE_BATTLES,
          sortParams.sortBy,
          sortParams.sortType,
        ],
        (data) => {
          if (!data || !data.data) return data;
          return {
            ...data,
            data: [battle, ...data.data],
          };
        },
      );
    },
    [queryClient, sortParams.sortBy, sortParams.sortType],
  );

  const removeBattle = useCallback(
    (data: { id: string }) => {
      queryClient.setQueryData<APIResponse<CaseBattleInterface[]>>(
        [
          BATTLES_QUERY_KEYS.GET_ACTIVE_BATTLES,
          sortParams.sortBy,
          sortParams.sortType,
        ],
        (prevData) => {
          if (!prevData || !prevData.data) return prevData;

          return {
            ...prevData,
            data: prevData.data.filter((battle) => battle.id !== data.id),
          };
        },
      );
    },
    [queryClient, sortParams.sortBy, sortParams.sortType],
  );

  const addUserToBattle = useCallback(
    ({
      user,
      battleId,
    }: {
      user: DetailedBattleUserInterface;
      battleId: string;
    }) => {
      queryClient.setQueryData<APIResponse<CaseBattleInterface[]>>(
        [
          BATTLES_QUERY_KEYS.GET_ACTIVE_BATTLES,
          sortParams.sortBy,
          sortParams.sortType,
        ],
        (data) => {
          if (!data || !data.data) return data;

          return {
            ...data,
            data: data.data.map((b) =>
              b.id === battleId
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
    [queryClient, sortParams.sortBy, sortParams.sortType],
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
    event: "game:battles:round",
    handler: updateBattle,
  });

  useSocket({
    event: "game:battles:cancel",
    handler: removeBattle,
  });

  useSocket({
    event: "game:battles:join",
    handler: addUserToBattle,
  });

  const handleTabChange = (tabIndex: number) => {
    setActiveTab(tabIndex);
  };

  const calculateTotalPages = () => {
    if (!historyData?.data?.total) return 1;
    return Math.max(1, Math.floor(historyData.data?.total / pageSize));
  };

  const isLoading = activeTab === 0 ? loadingActive : loadingHistory;

  const totalCount =
    activeTab === 0
      ? data?.data?.length || 0
      : typeof historyData?.data === "object"
        ? historyData?.data?.battles.length || 0
        : 0;

  return (
    <div className="w-full flex-col gap-4">
      <div className="mb-4">
        <BattlesHeader
          totalBattles={totalCount}
          currentSort={currentSort}
          setCurrentSort={setCurrentSort}
          onTabChange={handleTabChange}
          currentIndex={activeTab}
        />
      </div>

      {activeTab === 0 ? (
        isLoading || !data?.data ? (
          <Loading />
        ) : (
          <BattlesList battles={data?.data} />
        )
      ) : (
        <>
          {isLoading ? (
            <Loading />
          ) : historyData?.data && historyData.data?.battles.length > 0 ? (
            <div className="flex flex-col gap-4">
              <BattlesList
                battles={historyData?.data.battles}
                isHistory={true}
              />
              <div className="flex flex-col items-center justify-between sm:flex-row">
                <div className="flex w-full items-center justify-between">
                  <span className="text-sm text-light-4 font-medium">
                    {historyData?.data?.battles.length > 0 ? (
                      <>
                        <span className="text-white font-semibold">
                          {historyData?.data?.battles.length}
                        </span>{" "}
                        <Trans id="battles.total">Total Battles</Trans>
                      </>
                    ) : (
                      <Trans id="battles.no_entries">No entries found</Trans>
                    )}
                  </span>
                </div>
                <div className="flex w-full items-center justify-end gap-2">
                  <div className="flex items-center space-x-1 rounded p-1">
                    <Button
                      aria-label="Go to previous page"
                      variant="ghost"
                      onClick={() => setPage(page > 1 ? page - 1 : 1)}
                      disabled={page <= 1}
                    >
                      <ChevronLeftIcon className="size-4" aria-hidden="true" />
                    </Button>
                    {getPaginationRange(page, calculateTotalPages(), true).map(
                      (pageNum, index) =>
                        pageNum === -1 ? (
                          <span
                            key={`ellipsis-${index}`}
                            className="px-2 text-light-4"
                          >
                            ...
                          </span>
                        ) : (
                          <Button
                            key={`page-${pageNum}`}
                            variant={page === pageNum ? "secondary" : "ghost"}
                            onClick={() => setPage(pageNum)}
                            className="size-8 p-0"
                          >
                            {pageNum}
                          </Button>
                        ),
                    )}
                    <Button
                      aria-label="Go to next page"
                      variant="ghost"
                      onClick={() => {
                        setPage(page + 1);
                      }}
                      disabled={page >= calculateTotalPages()}
                    >
                      <ChevronRightIcon className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-40 w-full items-center justify-center rounded bg-dark-2">
              <div className="text-center text-foreground">
                <Trans id="battles.no_history">
                  There are no previous battles to show. Start by creating a new
                  one.
                </Trans>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
