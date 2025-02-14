"use client";

import { useQuery } from "@tanstack/react-query";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import { ExternalLink } from "lucide-react";
import React from "react";

import { verifiers } from "@/app/provably-fair/constants/verifiers";
import CopyableField from "@/components/copyable-field";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/table/data-table";
import { Icons } from "@/constants/icons";
import { BattlePlayerModeTexts } from "@/features/battles/constants";
import {
  getBattleHistory,
  getCase,
  getCaseHistory,
} from "@/features/battles/domain";
import { getCoinflipHistory } from "@/features/coinflip/domain";
import { EModalType } from "@/features/modal/types";
import { getPlinkoHistory } from "@/features/plinko/domain";
import { getRouletteHistory } from "@/features/roulette/domains";
import { useModal } from "@/hooks/useModal";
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
  const { openModal: openCaseInspectorModal } = useModal(
    EModalType.CASE_INSPECTOR,
  );
  const { openModal: openOtherProfileModal } = useModal(
    EModalType.OTHER_PROFILE,
  );

  const [currentVerifierIndex, setCurrentVerifierIndex] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] =
    React.useState<(typeof PAGE_SIZE_OPTIONS)[number]>(DEFAULT_PAGE_SIZE);
  const [sortFields, setSortFields] = React.useState<SortingState>([]);
  const [columns, setColumns] = React.useState<ColumnDef<IProvablyFair>[]>([]);

  const handleClickCase = async (caseOpened: string) => {
    const caseData = await getCase(caseOpened);
    openCaseInspectorModal({ content: caseData.data });
  };

  const currentVerifier = verifiers[currentVerifierIndex];
  const historyFunction = historyFunctions[currentVerifier.history || ""];

  const getVisibleColumns = (
    data: IProvablyFair[],
  ): ColumnDef<IProvablyFair>[] => {
    const visibleColumns: ColumnDef<IProvablyFair>[] = [];

    if (data.some((row) => row.createdAt)) {
      visibleColumns.push({
        cell: ({ row }) => {
          const date = new Date(row.original.createdAt);
          const formattedDate = date.toLocaleString("en-US", {
            month: "2-digit",
            day: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
          });
          return <span className="text-foreground">{formattedDate}</span>;
        },
        header: "Date",
        enableSorting: true,
      });
    }

    if (data.some((row) => row.serverSeed)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <CopyableField
            text={row.original.serverSeed}
            label={""}
            color={row.original.isHashed ? "text-red-500" : "text-foreground"}
          ></CopyableField>
        ),
        header: "Server Seed",
      });
    }

    if (data.some((row) => row.publicSeed)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <CopyableField
            text={row.original.publicSeed}
            label=""
          ></CopyableField>
        ),
        header: "Public Seed",
      });
    }

    if (data.some((row) => row.clientSeed)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <CopyableField
            text={row.original.clientSeed ?? ""}
            label=""
          ></CopyableField>
        ),
        header: "Client Seed",
      });
    }

    if (data.some((row) => row.eosBlockId)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <Button
            variant="ghost"
            onClick={() =>
              window.open(
                `https://eosflare.io/block/${row.original.eosBlockId}`,
                "_blank",
              )
            }
          >
            {row.original.eosBlockId}
            <ExternalLink />
          </Button>
        ),
        header: "EOS Block ID",
      });
    }

    if (data.some((row) => row.playerMode)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <span className="text-foreground">
            {row.original.playerMode !== undefined
              ? BattlePlayerModeTexts[row.original.playerMode]
              : "N/A"}
          </span>
        ),
        header: "Player Mode",
      });
    }

    if (data.some((row) => row.gameMode)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <span className="text-foreground">
            {(row.original.gameMode?.charAt(0).toUpperCase() ?? "") +
              (row.original.gameMode?.slice(1).toLocaleLowerCase() ?? "")}
          </span>
        ),
        header: "Game Mode",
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
          return (
            <span className="flex gap-2 text-foreground">
              {result?.winningTeamUsers?.map((user) => (
                <Button
                  key={user}
                  onClick={() => openOtherProfileModal({ userId: user })}
                  size={"xs-icon"}
                  variant={"ghost"}
                >
                  <Icons.Users /> User
                </Button>
              )) || "N/A"}
            </span>
          );
        },
        header: "Winning Team",
      });
    } else if (data.some((row) => row.result)) {
      visibleColumns.push({
        cell: ({ row }) => {
          const result = row.original.result;
          if (Array.isArray(result) && result.length > 0) {
            return <span className="text-foreground">{result[0].name}</span>;
          }
          return (
            <span className="text-foreground">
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
        cell: ({ row }) => (
          <Button
            onClick={() =>
              row.original.caseOpened &&
              handleClickCase(row.original.caseOpened)
            }
            size={"xs-icon"}
            variant={"ghost"}
          >
            <Icons.Cases /> Case
          </Button>
        ),
        header: "Case Opened",
      });
    }

    if (data.some((row) => row.cases !== undefined)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <span className="text-foreground">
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
        cell: ({ row }) => (
          <span className="text-foreground">{row.original.nonce}</span>
        ),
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
