"use client";
import { useQuery } from "@tanstack/react-query";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import React from "react";

import { DataTable } from "@/components/ui/table/data-table";
import { games } from "@/constants/games";
import { Icons } from "@/constants/icons";
import { PROFILE_QUERY_KEYS } from "@/features/profile/constants";
import { getGameTransactions } from "@/features/profile/domain";
import type { IGameTransaction } from "@/features/profile/types";
import { commafy } from "@/utils/commafy";

type TransactionStatus = "COMPLETED" | "PENDING" | "FAILED";

const STATUS_COLORS: Record<TransactionStatus, string> = {
  COMPLETED: "text-green-500",
  PENDING: "text-yellow-500",
  FAILED: "text-red-500",
} as const;

const getGameIcon = (gameType: string) => {
  const game = games.find((g) => g.name.toUpperCase() === gameType);
  if (game) {
    return <game.icon />;
  }
};

const columns: ColumnDef<IGameTransaction>[] = [
  {
    cell: ({ row }) => (
      <div className="flex items-center gap-1.5">
        <span className="text-gold-main">
          {getGameIcon(row.original.gameType)}
        </span>
        <span>
          {row.original.gameType
            .toLowerCase()
            .replace(/_/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase())}
        </span>
        <span className="text-xs text-white/40">
          (ID: <span className="text-white/60">{row.original.gameId}</span>)
        </span>
      </div>
    ),
    header: "Game",
  },
  {
    cell: ({ row }) => (
      <div className="flex items-center gap-1.5">
        <span>
          <Icons.Coin />
        </span>
        <span>{commafy(row.original.betAmount)}</span>
      </div>
    ),
    header: "Bet Amount",
    accessorKey: "betAmount", // Add accessorKey for sorting
    enableSorting: true, // Enable sorting
  },
  {
    cell: ({ row }) => (
      <span
        className={row.original.profit < 0 ? "text-white" : "text-green-500"}
      >
        {row.original.profit > 0 ? "Won" : "Lost"}
      </span>
    ),
    header: "Result",
  },
  {
    cell: ({ row }) => (
      <div className="flex items-center gap-1.5">
        <span>
          <Icons.Coin />
        </span>
        <span
          className={
            row.original.profit <= 0 ? "text-white" : STATUS_COLORS.COMPLETED
          }
        >
          {row.original.profit >= 0 ? "+" : ""}
          {commafy(row.original.profit)}
        </span>
      </div>
    ),
    header: "Profit",
    accessorKey: "profit", // Add accessorKey for sorting
    enableSorting: true, // Enable sorting
  },
  {
    cell: ({ row }) => (
      <span className="text-white/60">
        {formatTransactionTime(row.original.createdAt)}
      </span>
    ),
    header: "Time",
    accessorKey: "createdAt", // Add accessorKey for sorting
    enableSorting: true, // Enable sorting
  },
];

const formatTransactionTime = (time: number): string => {
  return new Date(time).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const Bets: React.FC = () => {
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const [sortFields, setSortFields] = React.useState<SortingState>([]); // Add sorting state

  const { data, isFetching: loading } = useQuery({
    queryKey: [PROFILE_QUERY_KEYS.GET_BETS, page, pageSize, sortFields],
    queryFn: () => getGameTransactions(page, pageSize, sortFields),
  });

  const onSortingChange = (newSortFields: SortingState) => {
    setSortFields(newSortFields);
  };

  return (
    <div className="size-full">
      <DataTable
        data={data?.data?.transactions || []}
        columns={columns}
        pageSize={pageSize}
        isLoading={loading}
        pageSizeOptions={[5, 10, 15, 20]}
        totalItems={
          (response?.data as unknown as IGameTransaction[])?.length || 0
        }
        currentPage={page}
        onCurrentPageChange={setPage}
        onPageSizeChange={setPageSize}
        onSortingChange={onSortingChange}
        sortFields={sortFields}
      />
    </div>
  );
};

export default Bets;
