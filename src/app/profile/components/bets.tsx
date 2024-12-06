import type { ColumnDef } from "@tanstack/react-table";
import React from "react";

import { DataTable } from "@/components/ui/table/data-table";
import { games } from "@/constants/games";
import { Icons } from "@/constants/icons";
import { useProfileContext } from "@/contexts/ProfileContext";

type IBetsData = {
  game: string;
  id: number;
  bet: number;
  result: string;
  profit: number;
  createdAt: string;
};

// ["Game", "ID", "Bet", "Result", "Profit", "Time"]}
const getGameIcon = (gameType: string) => {
  const game = games.find((g) => g.name.toUpperCase() === gameType);
  if (game) {
    return <game.icon />;
  }
};

const columns: ColumnDef<IBetsData>[] = [
  {
    cell: ({ row }) => (row.original.id ? row.original.id : "N/A"),
    header: "ID",
  },
  {
    cell: ({ row }) => (
      <div className="flex items-center gap-2 text-gold-main">
        <span>{getGameIcon(row.original.game)}</span>
        {row.original.game
          .toLowerCase()
          .replace(/_/g, " ")
          .replace(/\b\w/g, (char) => char.toUpperCase())}
      </div>
    ),
    header: "Game",
  },
  {
    cell: ({ row }) => (
      <div className="flex items-center gap-1">
        <span>
          <Icons.Coin />
        </span>
        <span>{row.original.bet}</span>
      </div>
    ),
    header: "Bet",
  },
  {
    cell: ({ row }) => (
      <span
        className={row.original.result === "COMPLETED" ? "text-green-500" : ""}
      >
        {row.original.result
          .toLowerCase()
          .replace(/\b\w/g, (char) => char.toUpperCase())}
      </span>
    ),
    header: "Result",
  },
  {
    cell: ({ row }) => (
      <div className="flex items-center gap-1">
        <span>
          <Icons.Coin />
        </span>
        <span
          className={
            row.original.profit < 0 ? "text-red-500" : "text-green-500"
          }
        >
          {row.original.profit}
        </span>
      </div>
    ),
    header: "Profit",
  },
  {
    cell: ({ row }) => <span>{row.original.createdAt}</span>,
    header: "Time",
  },
];

const Bets: React.FC = () => {
  const { gameTransactions, loading } = useProfileContext();
  const [data, setData] = React.useState<IBetsData[]>([]);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const timeFormatter = (time: string) => {
    const date = new Date(time);
    return date.toLocaleString();
  };

  React.useEffect(() => {
    if (gameTransactions) {
      const bets = gameTransactions.map((bet) => ({
        game: bet.transactionGameType,
        id: bet.id,
        bet: bet.amount,
        result: bet.status,
        profit: bet.way === "INCOMING" ? bet.amount : -bet.amount,
        createdAt: timeFormatter(bet.createdAt),

        // game: gameComponent(transaction.transactionGameType),
        // id: transaction.id,
        // bet: transaction.amount,
        // result: transaction.status,
        // profit:
        //   transaction.way === "INCOMING"
        //     ? transaction.amount
        //     : -transaction.amount,
        // time: timeFormatter(transaction.createdAt),
      }));
      setData(bets);
    }
  }, [gameTransactions]);

  React.useEffect(() => {
    // page and pageSize
  }, [page, pageSize]);

  return (
    <div className="size-full">
      <DataTable
        data={data}
        columns={columns}
        pageSize={pageSize}
        isLoading={loading}
        pageSizeOptions={[5, 10, 15, 20]}
        totalItems={data.length}
        currentPage={page}
        onCurrentPageChange={setPage}
        onPageSizeChange={setPageSize}
      />
    </div>
  );
};

export default Bets;
