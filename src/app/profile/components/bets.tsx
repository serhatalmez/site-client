"use client";
import { i18n } from "@lingui/core";
import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react";
import { useQuery } from "@tanstack/react-query";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import React from "react";

import { CoinDisplayer } from "@/components/coin-displayer";
import { BetResultModalData } from "@/components/modals/bet-result";
import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/table/data-table";
import { Games } from "@/features/app/constants/games";
import { getCaseBySlug } from "@/features/battles/domain";
import { BET_RESULT_MOCK_DATA } from "@/features/modal/bet-result";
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
  const game = Games[gameType];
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
    const caseData = await getCaseBySlug(caseOpened);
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
        <span className="flex w-full justify-start text-sm text-light-4">
          {row.original.gameId}
        </span>
      ),
      header: "ID",
    },
    {
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <span className="size-3 text-light-4">
            {getGameIcon(row.original.gameType as GameType)}
          </span>
          <span className="text-sm text-light-4">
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
          <span className="text-sm text-light-4">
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
            "text-light-4 text-sm",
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
              "text-sm",
              row.original.profit <= 0
                ? "text-light-4"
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
      id: "case",
      cell: ({ row }) => {
        if (!row.original.caseOpened) return null;
        return (
          <Button
            onClick={() => handleClickCase(row.original.caseOpened!)}
            size={"xs-icon"}
            variant={"ghost"}
            className="text-sm text-light-4"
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
            <span className="truncate pr-2 text-sm text-light-4">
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
    {
      cell: ({ row }) => (
        <span className="text-sm text-light-4 !text-right w-full">
          {formatTransactionTime(row.original.createdAt)}
        </span>
      ),
      header: () => <span className="flex w-full justify-end">{t`TIME`}</span>,
      accessorKey: "createdAt",
      enableSorting: true,
    },
  ];

  const playsTabs = [
    {
      name: <Trans id="games.all" message="All" />,
      onClick: () => handleTypeChange(""),
    },
    ...Object.values(Games).map((game) => ({
      name: typeof game.name === "string" ? game.name : i18n._(game.name),
      value: game.labelDefault,
      icon: game.icon,
      onClick: () => handleTypeChange(game.labelDefault),
    })),
  ];

  const { openModal } = useModal(EModalType.BET_RESULT);

  const handleRowClick = (row: IGameTransaction) => {
    console.log("triggered row click with data:", row);
    switch (row.gameType) {
      case "DICE": {
        let data = BET_RESULT_MOCK_DATA.DICE as BetResultModalData;
        data.time = new Date(row.createdAt);
        data.data[0].rows[0].content = <CoinDisplayer amount={row.betAmount} />;
        openModal(data);
        break;
      }
      case "MINES": {
        let data = BET_RESULT_MOCK_DATA.MINES as BetResultModalData;
        data.time = new Date(row.createdAt);
        data.data[0].rows[0].content = <CoinDisplayer amount={row.betAmount} />;
        openModal(data);
        break;
      }
      case "CASES": {
        let data = BET_RESULT_MOCK_DATA.CASES as BetResultModalData;
        data.time = new Date(row.createdAt);
        console.log("Case additional data:", row.additionalData);
        data.data[0].rows[0].content = {
          case: {
            name: row.additionalData?.case?.name || "Unknown Case",
            image:
              row.additionalData?.case?.imageUrl ||
              "https://cdn.csgold.bet/test-cases/5-Welfare.webp",
            value: row.additionalData?.case?.price || 0,
            amount: row.additionalData?.amount || 1,
          },
        };
        data.data[1].rows[0].content = <CoinDisplayer amount={row.betAmount} />;
        data.data[2].rows[0].content = {
          item: {
            itemData: [
              {
                name: row.additionalData?.skin.name,
                image: row.additionalData?.skin.imageUrl,
                value: row.additionalData?.skin.price || 0,
              },
            ],
          },
        };
        data.data[3].rows[0].content = (
          <CoinDisplayer
            className={cn("text-green-5", row.profit < 0 && "!text-red-2")}
            amount={row.profit}
          />
        );
        openModal(data);
        break;
      }
    }
  };

  return (
    <div className="size-full bg-dark-1 p-4 pb-6 rounded-lg">
      <Tabs variant="gray" buttonClassName="gap-2 h-7" tabs={playsTabs} />

      <div className="size-full px-4">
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
          onClick={handleRowClick}
        />
      </div>
    </div>
  );
};

export default Bets;
