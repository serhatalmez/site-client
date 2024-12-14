"use client";

import { useQuery } from "@tanstack/react-query";
import type { ColumnDef } from "@tanstack/react-table";
import React from "react";

import { DataTable } from "@/components/ui/table/data-table";
import { Icons } from "@/constants/icons";
import { PROFILE_QUERY_KEYS } from "@/features/profile/constants";
import { getCashierTransactions } from "@/features/profile/domain";
import type { ICashierTransaction } from "@/features/profile/types";

// Strong typing for transaction status
type TransactionStatus = "COMPLETED" | "PENDING" | "FAILED";
type TransactionWay = "INCOMING" | "OUTGOING";

interface IDisplayedTransaction {
  id: number;
  type: string;
  way: TransactionWay;
  amount: number | null;
  status: TransactionStatus;
  time: string;
}

const STATUS_COLORS: Record<TransactionStatus, string> = {
  COMPLETED: "text-green-500",
  PENDING: "text-yellow-500",
  FAILED: "text-red-500",
} as const;

// Separate component for amount display
const TransactionAmount = ({ amount }: { amount: number | null }) => {
  if (amount === null) return <span>N/A</span>;

  return (
    <div className="flex items-center gap-1.5">
      <Icons.Coin className="size-4" />
      <span>{amount.toLocaleString()}</span>
    </div>
  );
};

// Separate component for status display
const TransactionStatus = ({ status }: { status: TransactionStatus }) => (
  <span className={`font-medium ${STATUS_COLORS[status]}`}>
    {status.charAt(0) + status.slice(1).toLowerCase()}
  </span>
);

const columns: ColumnDef<IDisplayedTransaction>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => {
      const type = row.getValue<string>("type");
      return type
        .split("_")
        .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
        .join(" ");
    },
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => <TransactionAmount amount={row.getValue("amount")} />,
  },
  {
    accessorKey: "status",
    header: "Result",
    cell: ({ row }) => (
      <TransactionStatus status={row.getValue<TransactionStatus>("status")} />
    ),
  },
  {
    accessorKey: "time",
    header: "Time",
  },
];

const formatTransactionTime = (time: string): string => {
  return new Date(time).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const DEFAULT_PAGE_SIZE = 20;
const PAGE_SIZE_OPTIONS = [5, 10, 15, 20];

const Transactions = () => {
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] =
    React.useState<(typeof PAGE_SIZE_OPTIONS)[number]>(DEFAULT_PAGE_SIZE);

  const { data, isFetching } = useQuery({
    queryKey: [PROFILE_QUERY_KEYS.GET_TRANSACTIONS, page, pageSize],
    queryFn: () => getCashierTransactions(page, pageSize),
  });

  const transactions = React.useMemo(() => {
    if (!data?.data.transactions) return [];

    return data.data.transactions.map(
      (transaction: ICashierTransaction): IDisplayedTransaction => ({
        id: transaction.id,
        type: transaction.type,
        way: transaction.way,
        amount: transaction.amount ?? null,
        status: transaction.status as TransactionStatus,
        time: formatTransactionTime(transaction.createdAt),
      }),
    );
  }, [data]);

  return (
    <DataTable
      data={transactions}
      columns={columns}
      pageSize={pageSize}
      isLoading={isFetching}
      pageSizeOptions={PAGE_SIZE_OPTIONS}
      totalItems={data?.data.total ?? 0}
      currentPage={page}
      onCurrentPageChange={setPage}
      onPageSizeChange={setPageSize}
      onSortingChange={() => {}}
    />
  );
};

export default Transactions;
