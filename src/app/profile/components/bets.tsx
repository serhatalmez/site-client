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
import { BattlePlayerModeTexts } from "@/features/battles/constants";
import { getCaseBySlug } from "@/features/battles/domain";
import { RouletteColorToImage } from "@/features/landing/constants";
import { BET_RESULT_MOCK_DATA } from "@/features/modal/bet-result";
import { EModalType } from "@/features/modal/types";
import {
  PROFILE_QUERY_KEYS,
  STATUS_COLORS,
} from "@/features/profile/constants";
import {
  GameDetailsType,
  type IGameTransaction,
} from "@/features/profile/types";
import type { GameType } from "@/features/site/types";
import { getGameTransactions } from "@/features/wallet/domain";
import { useModal } from "@/hooks/useModal";
import Cases from "@/icons/cases.svg";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import { stringCleaner } from "@/utils/string-formatters";
import Image from "next/image";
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
          {row.original.id}
        </span>
      ),
      header: "ID",
    },
    {
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <span className="size-3 text-light-4">
            {getGameIcon(row.original.type as GameType)}
          </span>
          <span className="text-sm text-light-4">
            {stringCleaner(row.original.type as GameType)}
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
            {commafy(row.original.amount)}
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
      cell: ({ row }) => (
        <span className="text-sm text-light-4 !text-right w-full">
          {row.original.createdAt
            ? formatTransactionTime(
                row.original.createdAt instanceof Date
                  ? row.original.createdAt.getTime()
                  : row.original.createdAt,
              )
            : ""}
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
    switch (row.type) {
      case "DICE": {
        const rowData = row.details as Extract<
          GameDetailsType,
          { type: "DICE" }
        >;
        let data = BET_RESULT_MOCK_DATA.DICE as BetResultModalData;
        data.time = new Date();
        data.data[0].rows[0].content = (
          <CoinDisplayer amount={rowData.amount} />
        );
        data.data[1].rows[0].content = rowData.winChance;
        data.data[1].rows[1].content = rowData.rollType;
        data.data[2].rows[0].content = (
          <CoinDisplayer
            className={cn(row.profit < 0 ? "text-red-2" : "text-green-5")}
            amount={row.profit}
          />
        );
        data.data[2].rows[1].content = rowData.multiplier.toFixed(2);
        data.data[3].rows[0].content = row.id;
        openModal(data);
        break;
      }
      case "ROULETTE": {
        const rowData = row.details as Extract<
          GameDetailsType,
          { type: "ROULETTE" }
        >;
        const imgBetOn =
          RouletteColorToImage[rowData.bets[0].color as string] || null;
        const imgWinning = rowData.winningSide
          ? RouletteColorToImage[rowData.winningSide as string] || null
          : null;
        let data = BET_RESULT_MOCK_DATA.ROULETTE as BetResultModalData;
        data.time = new Date();
        data.data[0].rows[0].content = <CoinDisplayer amount={row.amount} />;
        data.data[1].rows[0].content = rowData.bets[0].multiplier;
        data.data[1].rows[0].icon = imgBetOn ? (
          <Image
            alt="Bet On"
            className="size-4"
            src={imgBetOn}
            width={16}
            height={16}
          />
        ) : null;
        data.data[1].rows[1].content =
          rowData.winningSide?.toLowerCase() || "N/A";
        data.data[1].rows[1].icon = imgWinning ? (
          <Image
            alt="Winning Side"
            className="size-4"
            src={imgWinning}
            width={16}
            height={16}
          />
        ) : null;
        data.data[2].rows[0].content = (
          <CoinDisplayer
            className={cn(row.profit < 0 ? "text-red-2" : "text-green-5")}
            amount={row.profit}
          />
        );
        data.data[2].rows[1].content = rowData.bets[0].multiplier.toFixed(2);
        data.data[3].rows[0].content = row.id;
        openModal(data);
        break;
      }
      case "MINES": {
        const rowData = row.details as Extract<
          GameDetailsType,
          { type: "MINES" }
        >;
        let data = BET_RESULT_MOCK_DATA.MINES as BetResultModalData;
        data.time = new Date();
        data.data[0].rows[0].content = <CoinDisplayer amount={row.amount} />;
        data.data[1].rows[0].content = rowData.minesCount + " Mines";
        data.data[2].rows[0].content = (
          <CoinDisplayer
            className={cn(row.profit < 0 ? "text-red-2" : "text-green-5")}
            amount={row.profit}
          />
        );
        data.data[2].rows[1].content =
          row.profit < 0 ? "0.00" : rowData.multiplier.toFixed(2);
        data.data[3].rows[0].content = row.id;
        openModal(data);
        break;
      }
      case "CASES": {
        const rowData = row.details as Extract<
          GameDetailsType,
          { type: "CASES" }
        >;
        let data = BET_RESULT_MOCK_DATA.CASES as BetResultModalData;
        data.time = new Date();
        data.data[0].rows[0].content = {
          case: {
            name: rowData?.case?.name || "Unknown Case",
            image:
              rowData?.case?.imageUrl ||
              "https://cdn.csgold.bet/test-cases/5-Welfare.webp",
            value: rowData?.case?.price || 0,
            amount: rowData?.amount || 1,
          },
        };
        data.data[1].rows[0].content = <CoinDisplayer amount={row.amount} />;
        data.data[2].rows[0].content = {
          item:
            rowData?.skin?.map((skin) => ({
              name: skin?.name,
              image: skin?.imageUrl,
              value: skin?.price || 0,
            })) || [],
        };

        data.data[3].rows[0].content = (
          <CoinDisplayer
            className={cn("text-green-5", row.profit < 0 && "!text-red-2")}
            amount={row.profit}
          />
        );
        data.data[4].rows[0].content = row.id;
        openModal(data);
        break;
      }
      case "CASE_BATTLES": {
        const rowData = row.details as Extract<
          GameDetailsType,
          { type: "CASE_BATTLES" }
        >;
        let data = BET_RESULT_MOCK_DATA.CASE_BATTLES as BetResultModalData;
        const flatCases = rowData.cases.reduce<any[]>((acc, caseItem) => {
          return acc.concat(
            Array(caseItem.amount || 1).fill({
              name: caseItem.case.name,
              image: caseItem.case.imageUrl,
              value: caseItem.case.price,
            }),
          );
        }, []);
        data.time = new Date();
        data.data[0].rows[0].content = <CoinDisplayer amount={row.amount} />;
        data.data[1].rows[0].content = `${rowData.battleMode.toLowerCase()} - ${BattlePlayerModeTexts[rowData.userMode]}`;
        data.data[1].rows[1].content = {
          cases: flatCases,
        };
        data.data[2].rows[0].content = (
          <CoinDisplayer
            className={cn("text-green-5", row.profit < 0 && "!text-red-2")}
            amount={row.profit}
          />
        );
        data.data[3].rows[0].content = row.id;
        openModal(data);
        break;
      }
      case "UPGRADER": {
        const rowData = row.details as Extract<
          GameDetailsType,
          { type: "UPGRADER" }
        >;
        let data = BET_RESULT_MOCK_DATA.UPGRADER as BetResultModalData;
        data.time = new Date();
        data.data[0].rows[0].content = (
          <CoinDisplayer amount={rowData.amount} />
        );
        data.data[1].rows[0].content = rowData.rollType;
        data.data[1].rows[1].content = rowData.winChance;
        data.data[2].rows[0].content = {
          item: [
            {
              name: rowData.skin.name,
              image: rowData.skin.image,
              value: rowData.skin.price,
            },
          ],
        };
        data.data[3].rows[0].content = (
          <CoinDisplayer
            className={cn("text-green-5", row.profit < 0 && "!text-red-2")}
            amount={row.profit}
          />
        );
        data.data[3].rows[1].content = rowData.multiplier.toFixed(2);
        data.data[4].rows[0].content = row.id;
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
          data={data?.data?.bets || []}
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
