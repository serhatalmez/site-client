"use client";

import {
  useInfiniteQuery,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { motion } from "framer-motion";
import { AnimatePresence } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { socket } from "@/config/socket";
import { ERoomType } from "@/features/app/constants/rooms";
import {
  BattleStates,
  BATTLE_LIST_SORT_OPTIONS,
  BATTLES_QUERY_KEYS,
} from "@/features/battles/constants";
import { getActiveBattles, getMeBattles } from "@/features/battles/domain";
import type {
  CaseBattleInterface,
  DetailedBattleUserInterface,
} from "@/features/battles/types";
import { useSocket } from "@/hooks/useSocket";
import type { APIResponse } from "@/types/api";

import BattlesHeader from "./battles-header";
import BattleTile from "./battle-tile";

const getBattleDelay = (index: number) => ((index % 10) + 1) * 0.1;

const BattleTileAnimated = ({
  battle,
  index,
  isHistory,
}: {
  battle: CaseBattleInterface;
  index: number;
  isHistory: boolean;
}) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 48, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: -48, scale: 1.1 }}
    transition={{
      duration: 0.6,
      type: "spring",
      delay: getBattleDelay(index),
    }}
    key={battle.id}
  >
    <BattleTile battle={battle} isHistory={isHistory} />
  </motion.div>
);

const BattleSkeletons = ({ count = 10 }: { count?: number }) =>
  Array.from({ length: count }).map((_, index) => (
    <div
      key={index}
      className="h-28 animate-pulse rounded-lg bg-dark-3 max-md:h-48"
    />
  ));

export function BattlesClient() {
  const queryClient = useQueryClient();

  const [currentSort, setCurrentSort] =
    useState<keyof typeof BATTLE_LIST_SORT_OPTIONS>("LATEST");
  const [activeTab, setActiveTab] = useState(0);
  const loadMoreRef = useRef<HTMLDivElement>(null);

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

  const {
    data: historyData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetching: loadingHistory,
  } = useInfiniteQuery({
    queryKey: [
      BATTLES_QUERY_KEYS.GET_BATTLE_HISTORY,
      sortParams.sortBy,
      sortParams.sortType,
    ],
    queryFn: async ({ pageParam = 0 }) => {
      return await getMeBattles(
        pageParam,
        10,
        sortParams.sortBy,
        sortParams.sortType,
      );
    },
    getNextPageParam: (lastPage, allPages) => {
      const loadedCount = allPages.reduce(
        (acc, page) => acc + (page.data?.battles?.length || 0),
        0,
      );
      const total = lastPage.data?.total || 0;
      return loadedCount < total ? allPages.length : undefined;
    },
    initialPageParam: 0,
    enabled: activeTab === 1,
  });

  useEffect(() => {
    if (activeTab !== 1 || !loadMoreRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(loadMoreRef.current);

    return () => observer.disconnect();
  }, [activeTab, hasNextPage, isFetchingNextPage, fetchNextPage]);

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

  const totalCount =
    activeTab === 0
      ? data?.data?.length || 0
      : historyData?.pages?.[0]?.data?.total || 0;

  const allHistoryBattles =
    historyData?.pages?.flatMap((page) => page.data?.battles || []) || [];

  const activeBattles = data?.data || [];
  const sortedActiveBattles = [...activeBattles].sort((a, b) => {
    const aIsEnded =
      a.state === BattleStates.FINISHED || a.state === BattleStates.CANCELED;
    const bIsEnded =
      b.state === BattleStates.FINISHED || b.state === BattleStates.CANCELED;

    if (aIsEnded === bIsEnded) return 0;

    return aIsEnded ? 1 : -1;
  });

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
      <div className="flex flex-col gap-3">
        <AnimatePresence mode="popLayout">
          {activeTab === 0 ? (
            <>
              {loadingActive ? (
                <>{BattleSkeletons({ count: 10 })}</>
              ) : activeBattles.length > 0 ? (
                sortedActiveBattles.map((battle, index) => (
                  <BattleTileAnimated
                    key={battle.id}
                    battle={battle}
                    index={index}
                    isHistory={false}
                  />
                ))
              ) : (
                <></>
              )}
            </>
          ) : (
            <>
              {loadingHistory && allHistoryBattles.length === 0 ? (
                <>{BattleSkeletons({ count: 10 })}</>
              ) : (
                <>
                  {allHistoryBattles.map((battle, index) => (
                    <BattleTileAnimated
                      key={battle.id}
                      battle={battle}
                      index={index}
                      isHistory={true}
                    />
                  ))}
                  {hasNextPage && (
                    <div
                      ref={loadMoreRef}
                      className="flex items-center justify-center"
                    >
                      {isFetchingNextPage ? (
                        Array.from({ length: 3 }).map((_, index) => (
                          <div
                            key={index}
                            className="h-28 w-full animate-pulse rounded-lg bg-dark-3"
                          />
                        ))
                      ) : (
                        <div className="h-4" />
                      )}
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
