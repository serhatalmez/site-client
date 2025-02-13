"use client";

import { useQuery } from "@tanstack/react-query";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import React from "react";

import { verifiers } from "@/app/provably-fair/constants/verifiers";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/table/data-table";
import { getBattleHistory, getCaseHistory } from "@/features/battles/domain";
import { getCoinflipHistory } from "@/features/coinflip/domain";
import { getPlinkoHistory } from "@/features/plinko/domain";
import { getRouletteHistory } from "@/features/roulette/domains";
import type { APIResponse } from "@/types/api";

import type {
  GameHistory,
  IBattleResult,
  IProvablyFair,
} from "./types.ts/provably";

const historyFunctions: {
  [key: string]: (
    page: number,
    pageSize: number,
    sortFields?: SortingState,
  ) => Promise<APIResponse<GameHistory>>;
} = {
  getRouletteHistory,
  getPlinkoHistory,
  getCoinflipHistory,
  getBattleHistory,
  getCaseHistory,
};

const DEFAULT_PAGE_SIZE = 20;
const PAGE_SIZE_OPTIONS = [5, 10, 15, 20];

const ProbablyFair: React.FC = () => {
  const [currentVerifierIndex, setCurrentVerifierIndex] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] =
    React.useState<(typeof PAGE_SIZE_OPTIONS)[number]>(DEFAULT_PAGE_SIZE);
  const [sortFields, setSortFields] = React.useState<SortingState>([]);
  const [columns, setColumns] = React.useState<ColumnDef<IProvablyFair>[]>([]);

  const currentVerifier = verifiers[currentVerifierIndex];
  const historyFunction = historyFunctions[currentVerifier.history || ""];

  const getVisibleColumns = (
    data: IProvablyFair[],
  ): ColumnDef<IProvablyFair>[] => {
    const visibleColumns: ColumnDef<IProvablyFair>[] = [];

    if (data.some((row) => row.createdAt)) {
      visibleColumns.push({
        cell: ({ row }) => <span>{row.original.createdAt}</span>,
        header: "Date",
        enableSorting: true,
      });
    }

    if (data.some((row) => row.serverSeed)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <span style={{ color: row.original.isHashed ? "red" : "inherit" }}>
            {row.original.serverSeed}
          </span>
        ),
        header: "Server Seed",
      });
    }

    if (data.some((row) => row.publicSeed)) {
      visibleColumns.push({
        cell: ({ row }) => <span>{row.original.publicSeed}</span>,
        header: "Public Seed",
      });
    }

    if (data.some((row) => row.clientSeed)) {
      visibleColumns.push({
        cell: ({ row }) => <span>{row.original.clientSeed}</span>,
        header: "Client Seed",
      });
    }

    if (data.some((row) => row.eosBlockId)) {
      visibleColumns.push({
        cell: ({ row }) => <span>{row.original.eosBlockId}</span>,
        header: "EOS Block ID",
      });
    }

    if (data.some((row) => row.playerMode)) {
      visibleColumns.push({
        cell: ({ row }) => <span>{row.original.playerMode}</span>,
        header: "Player Mode",
      });
    }

    const hasBattleResults = data.some(
      (row) =>
        typeof row.result === "object" &&
        row.result !== null &&
        "amountPerPlayer" in row.result,
    );
    if (hasBattleResults) {
      visibleColumns.push({
        cell: ({ row }) => {
          const result = row.original.result as IBattleResult;
          return <span>{result?.winningTeamUsers?.join(", ") || "N/A"}</span>;
        },
        header: "Winning Team",
      });
    } else if (data.some((row) => row.result)) {
      visibleColumns.push({
        cell: ({ row }) => {
          const result = row.original.result;
          if (Array.isArray(result) && result.length > 0) {
            return <span>{result[0].name}</span>;
          }
          return (
            <span>
              {typeof result === "string" || typeof result === "number"
                ? result?.toString()
                : "ON GOING"}
            </span>
          );
        },
        header: "Result",
      });
    }

    if (data.some((row) => row.caseOpened)) {
      visibleColumns.push({
        cell: ({ row }) => <span>{row.original.caseOpened}</span>,
        header: "Case Opened",
      });
    }

    if (data.some((row) => row.cases !== undefined)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <span>
            {row.original.cases
              ? row.original.cases.reduce(
                  (sum, caseItem) => sum + caseItem.amount,
                  0,
                )
              : "N/A"}
          </span>
        ),
        header: "Amount Cases",
      });
    }

    if (data.some((row) => row.nonce !== undefined)) {
      visibleColumns.push({
        cell: ({ row }) => <span>{row.original.nonce}</span>,
        header: "Nonce",
      });
    }

    return visibleColumns;
  };
  const { data, isLoading } = useQuery({
    queryKey: [
      "provablyFair",
      currentVerifierIndex,
      page,
      pageSize,
      sortFields,
    ],
    queryFn: async () => {
      if (!historyFunction) return { data: { rounds: [], total: 0 } };
      return historyFunction(Math.max(0, page - 1), pageSize, sortFields);
    },
  });

  React.useEffect(() => {
    if (data?.data.rounds) {
      setColumns(getVisibleColumns(data.data.rounds));
    }
  }, [data?.data.rounds]);

  const createMarkup = (html: string) => {
    return { __html: html };
  };

  return (
    <div className="main-padding flex w-full flex-col gap-6">
      <div className="flex items-center text-white">
        <span className="text-2xl font-bold">Provably Fair</span>
      </div>

      <div className="relative grid w-full grid-flow-row grid-cols-3 gap-3 rounded bg-dark-secondary text-white shadow-dark-secondary-box lg:flex lg:w-fit lg:gap-2 lg:p-1">
        {verifiers.map((verifier, index) => (
          <Button
            variant={currentVerifierIndex === index ? "default" : "ghost"}
            size="sm"
            key={index}
            onClick={() => {
              setCurrentVerifierIndex(index);
              setPage(1);
            }}
          >
            {verifier.title}
          </Button>
        ))}
      </div>

      <div className="flex w-full flex-col gap-4 rounded bg-dark-secondary p-6 shadow-dark-secondary-box">
        <div className="flex min-h-[70vh] flex-col gap-4 lg:flex-row">
          <div
            className="h-1/2 w-full text-foreground lg:h-full lg:w-1/2"
            dangerouslySetInnerHTML={createMarkup(currentVerifier.description)}
          />
          <div
            className="iframe-container h-1/2 w-full lg:h-[70vh] lg:w-1/2"
            dangerouslySetInnerHTML={createMarkup(currentVerifier.iframe)}
          />
        </div>
      </div>

      <DataTable
        data={data?.data.rounds ?? []}
        columns={columns}
        pageSize={pageSize}
        isLoading={isLoading}
        pageSizeOptions={PAGE_SIZE_OPTIONS}
        totalItems={data?.data.total ?? 0}
        currentPage={page}
        onCurrentPageChange={setPage}
        onPageSizeChange={setPageSize}
        onSortingChange={setSortFields}
        sortFields={sortFields}
      />
    </div>
  );
};

export default ProbablyFair;
export type { GameHistory, IProvablyFair };
