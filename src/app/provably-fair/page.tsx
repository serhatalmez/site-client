"use client";

import { useQuery } from "@tanstack/react-query";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import { Bot, ExternalLink } from "lucide-react";
import React from "react";

import { verifiers } from "@/app/provably-fair/constants/verifiers";
import CopyableField from "@/components/copyable-field";
import { Button } from "@/components/ui/button";
import { BattlePlayerModeTexts } from "@/features/battles/constants";
// import { getCase } from "@/features/battles/domain";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Cases from "@/icons/cases.svg";
import Users from "@/icons/users.svg";

import TableSection from "./components/TableSection";
import { VerifierDescription } from "./components/VerifierDescription";
import type {
  GameHistory,
  IBattleResult,
  ProvablyFair,
} from "./types/provably";
import { getCaseBySlug } from "@/features/battles/domain";

const ProbablyFair: React.FC = () => {
  const { openModal: openCaseInspectorModal } = useModal(
    EModalType.CASE_INSPECTOR,
  );
  const { openModal: openOtherProfileModal } = useModal(
    EModalType.OTHER_PROFILE,
  );

  const [currentVerifierIndex, setCurrentVerifierIndex] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const [sortFields, setSortFields] = React.useState<SortingState>([]);
  const [columns, setColumns] = React.useState<ColumnDef<ProvablyFair>[]>([]);

  const handleClickCase = async (caseOpened: string) => {
    const caseData = await getCaseBySlug(caseOpened);
    openCaseInspectorModal({ content: caseData.data });
  };

  const currentVerifier = verifiers[currentVerifierIndex];

  const getVisibleColumns = (
    data: ProvablyFair[],
  ): ColumnDef<ProvablyFair>[] => {
    const visibleColumns: ColumnDef<ProvablyFair>[] = [];

    if (data.some((row) => row.createdAt)) {
      visibleColumns.push({
        cell: ({ row }) => {
          const date = new Date(row.original.createdAt);
          const time = date.toLocaleString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          });
          const dateOnly = date.toLocaleString("en-US", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          });
          const formattedDate = `${time} ${dateOnly}`;
          return (
            <span className="truncate text-foreground">{formattedDate}</span>
          );
        },
        header: "Date",
        enableSorting: true,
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
            <span className="flex gap-2  text-foreground">
              {result?.winningTeamUsers?.map((user) => (
                <React.Fragment key={user}>
                  {user.startsWith("bot-") ? (
                    <span className="text-foreground/30">
                      <Bot />
                    </span>
                  ) : (
                    <Button
                      onClick={() => openOtherProfileModal({ userId: user })}
                      size={"xs-icon"}
                      variant={"ghost"}
                    >
                      <Users />
                    </Button>
                  )}
                </React.Fragment>
              )) || "N/A"}
            </span>
          );
        },
        header: "Winners",
      });
    } else if (data.some((row) => row.result)) {
      visibleColumns.push({
        cell: ({ row }) => {
          const result = row.original.result;
          if (Array.isArray(result) && result.length > 0) {
            return (
              <span className="truncate p-2 text-white">{result[0].name}</span>
            );
          }
          return (
            <span className="truncate text-white">
              {typeof result === "string" || typeof result === "number"
                ? result?.toString().toLowerCase() === "red"
                  ? "White"
                  : result?.toString().charAt(0).toUpperCase() +
                    result?.toString().slice(1).toLowerCase()
                : "Ongoing"}
            </span>
          );
        },
        header: "Result",
      });
    }

    if (data.some((row) => row.rolled !== undefined)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <span className="text-foreground">
            {row.original.rolled !== undefined
              ? Number(row.original.rolled).toFixed(4)
              : "N/A"}
          </span>
        ),
        header: "Rolled",
      });
    }

    if (data.some((row) => row.roll)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <span className="text-foreground">{row.original.roll ?? "N/A"}</span>
        ),
        header: "Bet Type",
      });
    }

    if (data.some((row) => row.multiplier !== undefined)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <span className="text-foreground">
            {row.original.multiplier !== undefined
              ? Number(row.original.multiplier).toFixed(2)
              : "N/A"}
          </span>
        ),
        header: "Multiplier",
      });
    }
    if (data.some((row) => row.serverSeed)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <CopyableField
            text={row.original.serverSeed}
            label="server-seed"
            color={row.original.isHashed ? "text-red-500" : "text-foreground"}
            disabled={row.original.isHashed}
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
            label="public-seed"
            disabled={row.original.isHashed}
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
            label="client-seed"
          ></CopyableField>
        ),
        header: "Client Seed",
      });
    }
    
    if (data.some((row) => row.minTicket !== undefined)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <CopyableField
            text={row.original.minTicket?.toString() ?? ""}
            label="min-ticket"
          ></CopyableField>
        ),
        header: "Min Ticket",
      });
    }
    
    if (data.some((row) => row.maxTicket !== undefined)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <CopyableField
            text={row.original.maxTicket?.toString() ?? ""}
            label="max-ticket"
          ></CopyableField>
        ),
        header: "Max Ticket",
      });
    }

    if (data.some((row) => row.price !== undefined)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <CopyableField
            text={row.original.price?.toString() ?? ""}
            label="target-price"
          ></CopyableField>
        ),
        header: "Target Price",
      });
    }

    if (data.some((row) => row.eosBlockId)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <div className="w-28">
            <Button
              variant="ghost"
              onClick={() =>
                window.open(
                  `https://eosflare.io/block/${row.original.eosBlockId}`,
                  "_blank",
                )
              }
              disabled={!row.original.eosBlockId}
            >
              {row.original.eosBlockId || "ONGOING"}
              <ExternalLink />
            </Button>
          </div>
        ),
        header: "EOS Block ID",
      });
    }

    if (data.some((row) => row.playerMode)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <div className="w-24">
            <span className=" text-foreground">
              {row.original.playerMode !== undefined
                ? BattlePlayerModeTexts[row.original.playerMode]
                : "N/A"}
            </span>
          </div>
        ),
        header: "Player Mode",
      });
    }

    if (data.some((row) => row.gameMode)) {
      visibleColumns.push({
        cell: ({ row }) => (
          <div className="w-24">
            <span className="text-foreground">
              {(row.original.gameMode?.charAt(0).toUpperCase() ?? "") +
                (row.original.gameMode?.slice(1).toLocaleLowerCase() ?? "")}
            </span>
          </div>
        ),
        header: "Game Mode",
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
            <Cases /> Case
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
      return currentVerifier.history(
        Math.max(0, page - 1),
        pageSize,
        sortFields,
      );
    },
  });

  const memoizedColumns = React.useMemo(() => {
    if (data?.data?.rounds) {
      return getVisibleColumns(data.data.rounds);
    }
    return [];
  }, [data?.data?.rounds]);

  React.useEffect(() => {
    setColumns(memoizedColumns);
  }, [memoizedColumns]);

  const handleVerifierChange = React.useCallback((index: number) => {
    setCurrentVerifierIndex(index);
    setPage(1);
  }, []);

  return (
    <div className="main-padding flex w-full flex-col gap-6">
      <div className="flex items-center text-white">
        <span className="text-2xl font-bold">Provably Fair</span>
      </div>

      <div className="relative grid w-full grid-flow-row grid-cols-3 gap-3 rounded-sm bg-dark-2 text-white shadow-dark-2-box lg:flex lg:w-fit lg:gap-2 lg:p-1">
        {verifiers.map((verifier, index) => (
          <Button
            variant={currentVerifierIndex === index ? "default" : "ghost"}
            size="sm"
            key={index}
            onClick={() => handleVerifierChange(index)}
          >
            {verifier.title}
          </Button>
        ))}
      </div>

      <VerifierDescription
        description={currentVerifier.description}
        iframe={currentVerifier.iframe}
      />

      <TableSection
        data={data?.data?.rounds ?? []}
        columns={columns}
        pageSize={pageSize}
        isLoading={isLoading}
        pageSizeOptions={[5, 10, 20]}
        totalItems={data?.data?.total ?? 0}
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
export type { GameHistory, ProvablyFair };
