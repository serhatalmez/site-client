"use client";
import { useQuery } from "@tanstack/react-query";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import { ListChecks } from "lucide-react";
import React from "react";

import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/table/data-table";
import { games } from "@/constants/games";
import { getCase } from "@/features/battles/domain";
import { EModalType } from "@/features/modal/types";
import { PROFILE_QUERY_KEYS } from "@/features/profile/constants";
import { getGameTransactions } from "@/features/profile/domain";
import { type IGameTransaction, STATUS_COLORS } from "@/features/profile/types";
import { useModal } from "@/hooks/useModal";
import Cases from "@/icons/cases.svg";
import Coin from "@/icons/coin.svg";
import { commafy } from "@/utils/commafy";
import { stringCleaner } from "@/utils/string-formatters";
const getGameIcon = (gameType: string) => {
  const game = games.find(
    (g) => stringCleaner(g.name) === stringCleaner(gameType),
  );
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
        <div className="flex items-center gap-1.5">
          <span className="text-yellow-2">
            {getGameIcon(row.original.gameType)}
          </span>
          <span className=" text-foreground">
            {stringCleaner(row.original.gameType)}
          </span>
        </div>
      ),
      header: "Game",
    },
    {
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <span className=" text-foreground">
            <ListChecks className="size-4" />
          </span>
          <span className="text-foreground">{row.original.gameId}</span>
        </div>
      ),
      header: "ID",
    },
    {
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <span>
            <Coin />
          </span>
          <span className="text-foreground">
            {commafy(row.original.betAmount)}
          </span>
        </div>
      ),
      header: "Play Amount",
      accessorKey: "betAmount",
      enableSorting: true,
    },
    {
      cell: ({ row }) => (
        <span className={"text-foreground"}>
          {row.original.profit > 0
            ? "Won"
            : row.original.profit < 0
              ? "Lost"
              : "Even"}
        </span>
      ),
      header: "Result",
    },
    {
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <span>
            <Coin />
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
      header: "Win",
      accessorKey: "profit",
      enableSorting: true,
    },
    {
      cell: ({ row }) => (
        <span className="text-table-gray-dark-text">
          {formatTransactionTime(row.original.createdAt)}
        </span>
      ),
      header: "Time",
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
            className="text-table-gray-dark-text"
          >
            <Cases /> Case
          </Button>
        );
      },
      header: ({ table }) => {
        const hasAnyCaseData = table
          .getRowModel()
          .rows.some((row) => row.original.caseOpened);
        return hasAnyCaseData ? "Case" : null;
      },
    },
    {
      id: "skinResult",
      cell: ({ row }) => {
        if (!row.original.result?.name) return null;

        return (
          <div className="w-28">
            <span className="text-table-gray-dark-text truncate pr-2">
              {row.original.result.name}
            </span>
          </div>
        );
      },
      header: ({ table }) => {
        const hasAnyResultData = table
          .getRowModel()
          .rows.some((row) => row.original.result?.name);
        return hasAnyResultData ? "Result" : null;
      },
    },
  ];
  const tableComponent = (
    <div className="size-full">
      <DataTable
        data={data?.data?.transactions || []}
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

  const playsTabs = [
    {
      name: "All",
      onClick: () => handleTypeChange(""),
      content: tableComponent,
    },
    ...games.map((game) => ({
      name: stringCleaner(game.name),
      value: game.name,
      icon: getGameIcon(game.name),
      onClick: () => handleTypeChange(game.name),
      content: tableComponent,
    })),
  ];

  return (
    <div className="size-full">
      <Tabs tabs={playsTabs} />
    </div>
  );
};

export default Bets;
