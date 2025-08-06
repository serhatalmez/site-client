"use client";

import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { useQuery } from "@tanstack/react-query";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import {
  CreditCard,
  Gift,
  HandCoins,
  Landmark,
  Users,
  VaultIcon,
} from "lucide-react";
import React from "react";

import { Tabs } from "@/components/tabs";
import { DataTable } from "@/components/ui/table/data-table";
import {
  CASHIER_TRANSACTIONS_ALL_TABS,
  PROFILE_QUERY_KEYS,
} from "@/features/profile/constants";
import type {
  CashierTransactionsTabInterface,
  ICashierTransaction,
  TransactionStatus,
} from "@/features/profile/types";
import { getCashierTransactions } from "@/features/wallet/domain";
import CasesIcon from "@/icons/cases.svg";
import Coin from "@/icons/coin.svg";
import LeaderboardIcon from "@/icons/leaderboard.svg";
import {
  formatTransactionTime,
  stringCleaner,
} from "@/utils/string-formatters";

const TransactionAmount = ({ amount }: { amount: number | null }) => {
  if (amount === null) return <span>N/A</span>;

  return (
    <div className="flex items-center gap-1.5">
      <Coin className="size-4" />
      <span>{amount.toLocaleString()}</span>
    </div>
  );
};

const TransactionStatus = ({ status }: { status: TransactionStatus }) => (
  <span className={`font-medium`}>{stringCleaner(status)}</span>
);

const columns: ColumnDef<ICashierTransaction>[] = [
  {
    accessorKey: "id",
    header: "ID",
    enableSorting: false,
  },
  {
    accessorKey: "type",
    header: t`Type`,
    cell: ({ row }) => {
      const type = row.getValue<string>("type");
      return stringCleaner(type);
    },
    enableSorting: false,
  },
  {
    accessorKey: "amount",
    header: t`Amount`,
    cell: ({ row }) => <TransactionAmount amount={row.getValue("amount")} />,
    enableSorting: true,
  },
  {
    accessorKey: "status",
    header: t`Result`,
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
    header: t`Time`,
    enableSorting: true,
  },
];

const CASHIER_TRANSACTIONS_TABS: CashierTransactionsTabInterface[] = [
  {
    type: <Trans id="cashier.tabs.all">All</Trans>,
    trueType: CASHIER_TRANSACTIONS_ALL_TABS,
  },
  {
    type: <Trans id="cashier.tabs.cashier">Cashier</Trans>,
    icon: Landmark,
    trueType: ["CASHIER"],
  },
  {
    type: <Trans id="cashier.tabs.tip">Tip</Trans>,
    icon: HandCoins,
    trueType: ["TIP"],
  },
  {
    type: <Trans id="cashier.tabs.vault">Vault</Trans>,
    icon: VaultIcon,
    trueType: ["VAULT"],
  },
  {
    type: <Trans id="cashier.tabs.rewards">Rewards</Trans>,
    icon: CasesIcon,
    trueType: ["RANKCASES", "RAKECASE"],
  },
  {
    type: <Trans id="cashier.tabs.affiliate">Affiliates</Trans>,
    icon: Users,
    trueType: ["AFFILIATE_CLAIM"],
  },
  {
    type: <Trans id="cashier.tabs.leaderboard">Leaderboard</Trans>,
    icon: LeaderboardIcon,
    trueType: ["LEADERBOARD", "RAFFLE"],
  },
  {
    type: <Trans id="cashier.tabs.gift_cards">Gift Cards</Trans>,
    icon: CreditCard,
    trueType: ["GIFTCARD"],
  },
  {
    type: <Trans id="cashier.tabs.bonus">Bonus</Trans>,
    icon: Gift,
    trueType: ["BONUS", "RAIN", "STAFF_CREDIT", "PROMOCODE"],
  },
];

const Transactions = () => {
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const [sortFields, setSortFields] = React.useState<SortingState>([]);
  const [trueType, setTrueType] = React.useState<string[]>(
    CASHIER_TRANSACTIONS_ALL_TABS,
  );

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

  const CashierTabs = [
    ...CASHIER_TRANSACTIONS_TABS.map(({ type, icon: Icon, trueType }) => ({
      name: type,
      icon: Icon ? <Icon /> : null,
      onClick: () => handleTypeChange(trueType),
    })),
  ];

  return (
    <div className="size-full gap-6 rounded-lg bg-dark-1 p-4 pb-6">
      <Tabs
        buttonVariant="secondary"
        tabsClassName="w-full bg-dark-2 p-1 gap-1"
        buttonClassName="gap-2"
        tabs={CashierTabs}
      />
      <div className="size-full">
        <DataTable
          data={data?.data?.transactions ?? []}
          columns={columns}
          pageSize={pageSize}
          isLoading={isFetching}
          pageSizeOptions={[5, 10, 15, 20]}
          totalItems={data?.data?.total ?? 0}
          currentPage={page}
          onCurrentPageChange={setPage}
          onPageSizeChange={setPageSize}
          onSortingChange={setSortFields}
          sortFields={sortFields}
        />
      </div>
    </div>
  );
};

export default Transactions;
