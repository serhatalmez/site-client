"use client";

import { useMutation } from "@tanstack/react-query";
import type { ColumnDef } from "@tanstack/react-table";
import React, { useEffect } from "react";

import { DataTable } from "@/components/ui/table/data-table";
import { Icons } from "@/constants/icons";
import { getCashierTransactions } from "@/features/profile/domain";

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

// "Type", "ID", "Amount", "Way", "Time", "Status"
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

const Transactions: React.FC = () => {
  // const { getCashierTransactions } = useProfileContext();
  const [data, setData] = React.useState<IDisplayedTransaction[]>([]);
  const [page, setPage] = React.useState(1);
  // const [loading, setLoading] = React.useState(false);
  const [pageSize, setPageSize] = React.useState(20);
  const [totalItems, setTotalItems] = React.useState(0);
  const [cashierTransactions, setCashierTransactions] = React.useState<
    IDisplayedTransaction[]
  >([]);

  const { mutate, isPending: loading } = useMutation({
    mutationFn: getCashierTransactions,
    onSuccess: (response) => {
      const transactions = response.data.transactions.map((transaction) => ({
        id: transaction.id,
        type: transaction.type,
        way: transaction.way,
        amount: transaction.amount,
        status: transaction.status,
        time: timeFormatter(transaction.createdAt),
      }));

      setData(transactions);
      setTotalItems(response.data.total);
    },
  });

  const refetchCashierTransactions = () => {
    mutate({ page, pageSize });
  };

  React.useEffect(() => {
    refetchCashierTransactions();
  }, [page, pageSize, getCashierTransactions]);

  const timeFormatter = (time: string) => {
    const date = new Date(time);
    return date.toLocaleString();
  };

  return (
    <div className="size-full">
      <DataTable
        data={cashierTransactions}
        columns={columns}
        pageSize={pageSize}
        isLoading={loading}
        pageSizeOptions={[5, 10, 15, 20]}
        totalItems={totalItems}
        currentPage={page}
        onCurrentPageChange={setPage}
        onPageSizeChange={setPageSize}
      />
    </div>
  );
};

export default Transactions;
