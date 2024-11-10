import React, { useEffect } from "react";

import DataTable from "@/components/ui/datatable";
import { useProfileContext } from "@/contexts/ProfileContext";

interface IDisplayedGameBets {
  game: string;
  id: number;
  bet: number;
  [key: string]: unknown;
}

const GameTransactionTable: React.FC = () => {
  const { gameTransactions, loading, error } = useProfileContext();
  const [editedTransactions, setEditedTransactions] = React.useState<
    IDisplayedGameBets[]
  >([]);
  const ITEMS_PER_PAGE = 5;

  useEffect(() => {
    if (gameTransactions.length === 0) return;
    const edited = gameTransactions.map((transaction) => {
      return {
        game: transaction.transactionGameType,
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
