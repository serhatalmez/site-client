"use client";
import { i18n } from "@lingui/core";
import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react";
import { useQuery } from "@tanstack/react-query";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import React from "react";

import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/table/data-table";
import { games } from "@/constants/games";
import { getCase } from "@/features/battles/domain";
import { EModalType } from "@/features/modal/types";
import {
  PROFILE_QUERY_KEYS,
  STATUS_COLORS,
} from "@/features/profile/constants";
import { type IGameTransaction } from "@/features/profile/types";
import type { GameType } from "@/features/site/types";
import { getGameTransactions } from "@/features/wallet/domain";
import { useModal } from "@/hooks/useModal";
import Cases from "@/icons/cases.svg";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import { stringCleaner } from "@/utils/string-formatters";

export const getGameIcon = (gameType: GameType) => {
  const game = games[gameType];
  if (game) {
    return <game.icon />;
  }
};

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
  const handleClickCase = async (caseOpened: string) => {
    const caseData = await getCase(caseOpened);
    openCaseInspectorModal({ content: caseData.data });
  };
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const [sortFields, setSortFields] = React.useState<SortingState>([]);
  const [type, setType] = React.useState("");
  const { openModal: openCaseInspectorModal } = useModal(
    EModalType.CASE_INSPECTOR,
  );

  const { data, isFetching: loading } = useQuery({
    queryKey: [PROFILE_QUERY_KEYS.GET_BETS, page, pageSize, sortFields, type],
    queryFn: () =>
      getGameTransactions(
        page,
        pageSize,
        sortFields,
        type.replaceAll(" ", "_").toLocaleUpperCase(),
      ),
  });

  const onSortingChange = (newSortFields: SortingState) => {
    setSortFields(newSortFields);
  };

  const handleTypeChange = (newType: string) => {
    setType(newType);
    setPage(1);
  };
  const columns: ColumnDef<IGameTransaction>[] = [
    {
      cell: ({ row }) => (
        <span className="flex w-full justify-start text-sm font-semibold text-light-2">
          {row.original.gameId}
        </span>
      ),
      header: "ID",
    },
    {
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <span className="size-3 text-light-2">
            {getGameIcon(row.original.gameType as GameType)}
          </span>
          <span className="text-sm font-semibold text-light-2">
            {stringCleaner(row.original.gameType)}
          </span>
        </div>
      ),
      header: t`Game`,
    },
    {
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <span>
            <Coin />
          </span>
          <span className="text-sm font-bold text-light-1">
            {commafy(row.original.betAmount)}
          </span>
        </div>
      ),
      header: t`Amount`,
      accessorKey: "betAmount",
      enableSorting: true,
    },
    {
      cell: ({ row }) => (
        <span
          className={cn(
            "text-light-2 text-sm font-semibold",
            row.original.profit > 0
              ? STATUS_COLORS.COMPLETED
              : STATUS_COLORS.FAILED,
          )}
        >
          {row.original.profit > 0
            ? "Won"
            : row.original.profit < 0
              ? "Lost"
              : "Even"}
        </span>
      ),
      header: t`Result`,
    },
    {
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <span>
            <Coin />
          </span>
          <span
            className={cn(
              "text-sm font-bold",
              row.original.profit <= 0
                ? "text-light-1"
                : STATUS_COLORS.COMPLETED,
            )}
          >
            {commafy(row.original.profit)}
          </span>
        </div>
      ),
      header: t`PNL`,
      accessorKey: "profit",
      enableSorting: true,
    },
    {
      cell: ({ row }) => (
        <span className="text-sm font-semibold text-light-2">
          {formatTransactionTime(row.original.createdAt)}
        </span>
      ),
      header: () => <span className="flex w-full justify-end">{t`TIME`}</span>,
      accessorKey: "createdAt",
      enableSorting: true,
    },
    {
      id: "case",
      cell: ({ row }) => {
        if (!row.original.caseOpened) return null;
        return (
          <Button
            onClick={() => handleClickCase(row.original.caseOpened!)}
            size={"xs-icon"}
            variant={"ghost"}
            className="text-sm font-semibold text-light-2"
          >
            <Cases /> Case
          </Button>
        );
      },
      header: ({ table }) => {
        const hasAnyCaseData = table
          .getRowModel()
          .rows.some((row) => row.original.caseOpened);
        return hasAnyCaseData ? t`Case` : null;
      },
    },
    {
      id: "skinResult",
      cell: ({ row }) => {
        if (!row.original.result?.name) return null;

        return (
          <div className="w-28">
            <span className="truncate pr-2 text-sm font-semibold text-light-2">
              {row.original.result.name}
            </span>
          </div>
        );
      },
      header: ({ table }) => {
        const hasAnyResultData = table
          .getRowModel()
          .rows.some((row) => row.original.result?.name);
        return hasAnyResultData ? t`Result` : null;
      },
    },
  ];

  const playsTabs = [
    {
      name: <Trans id="games.all" message="All" />,
      onClick: () => handleTypeChange(""),
    },
    ...Object.values(games)
      .filter((game) => game.labelDefault !== "Match Betting")
      .map((game) => ({
        name: typeof game.name === "string" ? game.name : i18n._(game.name),
        value: game.labelDefault,
        icon: game.icon,
        onClick: () => handleTypeChange(game.labelDefault),
      })),
  ];

  return (
    <div className="size-full gap-6 rounded-lg bg-dark-1 p-4 pb-6">
      <Tabs
        tabsClassName="w-full bg-dark-2 p-1 gap-1"
        buttonClassName="gap-2"
        tabs={playsTabs}
      />
      <div className="size-full">
        <DataTable
          data={data?.data?.transactions || []}
          columns={columns}
          pageSize={pageSize}
          isLoading={loading}
          pageSizeOptions={[5, 10, 15, 20]}
          totalItems={data?.data?.total || 0}
          currentPage={page}
          onCurrentPageChange={setPage}
          onPageSizeChange={setPageSize}
          onSortingChange={onSortingChange}
          sortFields={sortFields}
        />
      </div>
    </div>
  );
};

export default Bets;
