import React, { useEffect } from "react";

import DataTable from "@/components/ui/datatable";
import { games } from "@/constants/games";
import { useProfileContext } from "@/contexts/ProfileContext";

interface IDisplayedGameBets {
  game: React.JSX.Element;
  id: number;
  bet: number;
  [key: string]: unknown;
}

const getGameIcon = (gameType: string) => {
  const game = games.find((g) => g.name.toUpperCase() === gameType);
  if (game) {
    return <game.icon />;
  }
};

const GameTransactionTable: React.FC = () => {
  const { gameTransactions, loading } = useProfileContext();
  const [editedTransactions, setEditedTransactions] = React.useState<
    IDisplayedGameBets[]
  >([]);
  const ITEMS_PER_PAGE = 5;

  const gameComponent = (game: string) => {
    const gameIcon = getGameIcon(game);
    return (
      <div className="flex items-center gap-2 capitalize">
        {gameIcon}
        {game}
      </div>
    );
  };

  useEffect(() => {
    if (gameTransactions.length === 0) return;
    const edited = gameTransactions.map((transaction) => {
      return {
        game: gameComponent(transaction.transactionGameType),
        id: transaction.id,
        bet: transaction.amount,
        result: transaction.status,
        profit:
          transaction.way === "INCOMING"
            ? transaction.amount
            : -transaction.amount,
        time: timeFormatter(transaction.createdAt),
      };
    });
    setEditedTransactions(edited);
  }, [gameTransactions]);

  const timeFormatter = (time: string) => {
    const date = new Date(time);
    return date.toLocaleString();
  };

  return (
    <div className="size-full px-4">
      {loading && <div>Loading...</div>}
      <DataTable
        titles={["Game", "ID", "Bet", "Result", "Profit", "Time"]}
        data={editedTransactions}
        itemsPerPage={ITEMS_PER_PAGE}
      />
    </div>
  );
};

export default GameTransactionTable;
