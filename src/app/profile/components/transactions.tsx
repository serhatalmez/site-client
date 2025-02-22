"use client";

import { useQuery } from "@tanstack/react-query";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import React from "react";

import { Tabs } from "@/components/tabs";
import { DataTable } from "@/components/ui/table/data-table";
import { Icons } from "@/constants/icons";
import { PROFILE_QUERY_KEYS } from "@/features/profile/constants";
import { getCashierTransactions } from "@/features/profile/domain";
import type {
  ICashierTransaction,
  TransactionStatus,
} from "@/features/profile/types";
import { CashierTransactions, STATUS_COLORS } from "@/features/profile/types";
import {
  formatTransactionTime,
  stringCleaner,
} from "@/utils/string-formatters";

const TransactionAmount = ({ amount }: { amount: number | null }) => {
  if (amount === null) return <span>N/A</span>;

  return (
    <div className="flex items-center gap-1.5">
      <Icons.Coin className="size-4" />
      <span>{amount.toLocaleString()}</span>
    </div>
  );
};

const TransactionStatus = ({ status }: { status: TransactionStatus }) => (
  <span className={`font-medium ${STATUS_COLORS[status]}`}>
    {stringCleaner(status)}
  </span>
);

const columns: ColumnDef<ICashierTransaction>[] = [
  {
    accessorKey: "id",
    header: "ID",
    enableSorting: false,
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => {
      const type = row.getValue<string>("type");
      return stringCleaner(type);
    },
    enableSorting: false,
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => <TransactionAmount amount={row.getValue("amount")} />,
    enableSorting: true,
  },
  {
    accessorKey: "status",
    header: "Result",
    cell: ({ row }) => (
      <TransactionStatus status={row.getValue<TransactionStatus>("status")} />
    ),
    enableSorting: false,
  },
  {
    cell: ({ row }) => (
      <span>{formatTransactionTime(row.original.createdAt)}</span>
    ),
    accessorKey: "createdAt",
    header: "Time",
    enableSorting: true,
  },
];

const Transactions = () => {
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const [sortFields, setSortFields] = React.useState<SortingState>([]);
  const [trueType, setTrueType] = React.useState<string[]>([]);

  const { data, isFetching } = useQuery({
    queryKey: [
      PROFILE_QUERY_KEYS.GET_TRANSACTIONS,
      page,
      pageSize,
      sortFields,
      trueType,
    ],
    queryFn: () => getCashierTransactions(page, pageSize, sortFields, trueType),
  });

  const handleTypeChange = (newTrueType: string[]) => {
    setTrueType(newTrueType);
    setPage(1);
  };

  const tableComponent = (
    <div className="size-full">
      <DataTable
        data={data?.data.transactions ?? []}
        columns={columns}
        pageSize={pageSize}
        isLoading={isFetching}
        pageSizeOptions={[5, 10, 15, 20]}
        totalItems={data?.data.total ?? 0}
        currentPage={page}
        onCurrentPageChange={setPage}
        onPageSizeChange={setPageSize}
        onSortingChange={setSortFields}
        sortFields={sortFields}
      />
    </div>
  );

  const CashierTabs = [
    {
      name: "All",
      value: "all",
      onClick: () => handleTypeChange([]),
      content: tableComponent,
    },
    ...CashierTransactions.map(({ type, icon: Icon, trueType }) => ({
      name: type,
      icon: <Icon />,
      onClick: () => handleTypeChange(trueType),
      content: tableComponent,
    })),
  ];

  return (
    <div className="size-full">
      <Tabs tabs={CashierTabs} />
    </div>
  );
};

export default Transactions;
