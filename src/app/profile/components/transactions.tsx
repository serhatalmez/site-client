"use client";

import { useQuery } from "@tanstack/react-query";
import type { ColumnDef } from "@tanstack/react-table";
import React, { useEffect, useMemo, useState } from "react";

import { DataTable } from "@/components/ui/table/data-table";
import { Icons } from "@/constants/icons";
import { PROFILE_QUERY_KEYS } from "@/features/profile/constants";
import { getCashierTransactions } from "@/features/profile/domain";
import { ICashierTransaction } from "@/features/profile/types";

interface IDisplayedTransaction {
  id: number;
  type: string;
  way: "INCOMING" | "OUTGOING";
  amount?: number;
  status: string;
  time: string;
}

const StatusColors = {
  COMPLETED: "text-green-500",
  PENDING: "text-yellow-500",
  FAILED: "text-red-500",
};

const columns: ColumnDef<IDisplayedTransaction>[] = [
  {
    cell: ({ row }) => (row.original.id ? row.original.id : "N/A"),
    header: "ID",
  },
  {
    cell: ({ row }) => (
      <span>
        {row.original.type
          .toLowerCase()
          .replace(/\b\w/g, (char) => char.toUpperCase())}
      </span>
    ),
    header: "Type",
  },
  {
    cell: ({ row }) => (
      <div className="flex items-center gap-1">
        <span>
          <Icons.Coin />
        </span>
        <span>{row.original.amount}</span>
      </div>
    ),
    header: "Amount",
  },
  {
    cell: ({ row }) => (
      <span
        className={
          StatusColors[row.original.status as keyof typeof StatusColors]
        }
      >
        {row.original.status
          .toLowerCase()
          .replace(/\b\w/g, (char) => char.toUpperCase())}
      </span>
    ),
    header: "Result",
  },
  {
    cell: ({ row }) => (row.original.time ? row.original.time : "N/A"),
    header: "Time",
  },
];

const timeFormatter = (time: string) => {
  const date = new Date(time);
  return date.toLocaleString();
};

const Transactions = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const { data, isFetching: loading } = useQuery({
    queryKey: [PROFILE_QUERY_KEYS.GET_TRANSACTIONS, page, pageSize],
    queryFn: () => getCashierTransactions(page, pageSize),
  });

  const cashierTransactions = useMemo(() => {
    if (!data) return [];
    return data.data.transactions.map((transaction: ICashierTransaction) => ({
      id: transaction.id,
      type: transaction.type,
      way: transaction.way,
      amount: transaction.amount,
      status: transaction.status,
      time: timeFormatter(transaction.createdAt),
    }));
  }, [data]);

  return (
    <div className="size-full">
      <DataTable
        data={cashierTransactions}
        columns={columns}
        pageSize={pageSize}
        isLoading={loading}
        pageSizeOptions={[5, 10, 15, 20]}
        totalItems={data?.data.total || 0}
        currentPage={page}
        onCurrentPageChange={setPage}
        onPageSizeChange={setPageSize}
      />
    </div>
  );
};

export default Transactions;
