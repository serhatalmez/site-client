import React, { useState, useEffect } from "react";
import { games } from "@/constants/games";
import { GameTransaction } from "@/contexts/UserContext/types";
import { useProfileContext } from "@/contexts/UserContext/UserContext";
import Image from "next/image";
import "@/components/Modals/UserProfile/Tables/TransactionTable.scss";

const GameTransactionTable: React.FC = () => {
  const { gameTransactions, loading, error } = useProfileContext();
  const [displayedTransactions, setDisplayedTransactions] = useState<
    GameTransaction[]
  >([]);
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 5;

  useEffect(() => {
    updateDisplayedTransactions(gameTransactions, currentPage);
  }, [gameTransactions, currentPage]);

  const updateDisplayedTransactions = (
    transactions: GameTransaction[],
    page: number
  ) => {
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    setDisplayedTransactions(transactions.slice(startIndex, endIndex));
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    const maxPage = Math.ceil(gameTransactions.length / ITEMS_PER_PAGE);
    if (currentPage < maxPage) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const totalPages = Math.ceil(gameTransactions.length / ITEMS_PER_PAGE);

  const getGameIcon = (gameType: string) => {
    const game = games.find((g) => g.name.toUpperCase() === gameType);
    if (game) {
      return <game.icon />;
    }
  };

  if (loading) return <div>Loading transactions...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="transaction-table">
      <table>
        <thead>
          <tr>
            <th>GAME</th>
            <th>ID</th>
            <th>Bet</th>
            <th>RESULT</th>
            <th>PROFIT</th>
            <th>TIME</th>
          </tr>
        </thead>
        <tbody>
          {displayedTransactions.map((transaction) => (
            <tr key={transaction.id}>
              <td>
                {getGameIcon(transaction.transactionGameType)}
                <span>{transaction.transactionGameType}</span>
              </td>
              <td>{transaction.gameId}</td>
              <td>
                <Image
                  width={30}
                  height={30}
                  src="/assets/img/app/chips.svg"
                  alt="Chips"
                />
                {transaction.amount.toFixed(2)}
              </td>
              <td
                className={`result ${
                  transaction.way === "INCOMING" ? "win" : "Bet"
                }`}
              >
                {transaction.way === "INCOMING" ? "Win" : "Bet"}
              </td>
              <td className={transaction.way === "INCOMING" ? "profit" : "Bet"}>
                <Image
                  width={30}
                  height={30}
                  src="/assets/img/app/chips.svg"
                  alt="Chips"
                />
                {transaction.way === "INCOMING" ? "+" : "-"}
                {transaction.amount.toFixed(2)}
              </td>
              <td>{new Date(transaction.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pagination">
        <button onClick={handlePrevious} disabled={currentPage === 1}>
          PREVIOUS
        </button>
        <span>
          PAGE {currentPage} / {totalPages}
        </span>
        <button onClick={handleNext} disabled={currentPage === totalPages}>
          NEXT
        </button>
      </div>
    </div>
  );
};

export default GameTransactionTable;
