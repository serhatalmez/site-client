"use client";
import { useQuery } from "@tanstack/react-query";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import React, { useMemo } from "react";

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

type IBetsData = {
  game: string;
  id: number;
  bet: number;
  result: string;
  profit: number;
  createdAt: string;
};

const getGameIcon = (gameType: string) => {
  const game = games.find((g) => g.name.toUpperCase() === gameType);
  if (game) {
    return <game.icon />;
  }
};

const columns: ColumnDef<IBetsData>[] = [
  {
    cell: ({ row }) => (row.original.id ? row.original.id : "N/A"),
    header: "ID",
  },
  {
    cell: ({ row }) => (
      <div className="flex items-center gap-1.5">
        <span className="text-gold-main">{getGameIcon(row.original.game)}</span>
        {row.original.game
          .toLowerCase()
          .replace(/_/g, " ")
          .replace(/\b\w/g, (char) => char.toUpperCase())}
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
        <span>{commafy(row.original.bet)}</span>
      </div>
    ),
    header: "Bet",
    accessorKey: "amount", // Add accessorKey for sorting
    enableSorting: true, // Enable sorting
  },
  {
    cell: ({ row }) => (
      <span
        className={
          STATUS_COLORS[row.original.result as TransactionStatus] || ""
        }
      >
        {row.original.result
          .toLowerCase()
          .replace(/\b\w/g, (char) => char.toUpperCase())}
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
            row.original.profit < 0 ? "text-white" : STATUS_COLORS.COMPLETED
          }
        >
          {row.original.profit > 0 ? "+" : ""}
          {commafy(row.original.profit)}
        </span>
      </div>
    ),
    header: "Profit",
    accessorKey: "profit", // Add accessorKey for sorting
    enableSorting: true, // Enable sorting
  },
  {
    cell: ({ row }) => <span>{row.original.createdAt}</span>,
    header: "Time",
  },
];

const timeFormatter = (time: string) => {
  const date = new Date(time);
  return date.toLocaleString();
};

const Bets: React.FC = () => {
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const [sortFields, setSortFields] = React.useState<SortingState>([]); // Add sorting state

  const { data, isFetching: loading } = useQuery({
    queryKey: [PROFILE_QUERY_KEYS.GET_BETS, page, pageSize, sortFields],
    queryFn: () => getGameTransactions(page, pageSize, sortFields),
  });
  const gameTransactions = useMemo(() => {
    return (
      data?.data.transactions.map((transaction: IGameTransaction) => ({
        game: transaction.transactionGameType,
        id: transaction.id,
        bet: transaction.amount,
        result: transaction.status,
        profit:
          transaction.way === "INCOMING"
            ? transaction.amount
            : -transaction.amount,
        createdAt: timeFormatter(transaction.createdAt),
      })) ?? []
    );
  }, [data]);

  const onSortingChange = (newSortFields: SortingState) => {
    setSortFields(newSortFields);
  };

  return (
    <div className="size-full">
      <DataTable
        data={gameTransactions}
        columns={columns}
        pageSize={pageSize}
        isLoading={loading}
        pageSizeOptions={[5, 10, 15, 20]}
        totalItems={data?.data.total || 0}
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
