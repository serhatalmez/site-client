import "@/components/Modals/UserProfile/Tables/TransactionTable.scss";

import Image from "next/image";
import React, { useEffect, useState } from "react";

import { Button } from "@/components/Button";
import { games } from "@/constants/games";
import { useProfileContext } from "@/contexts/ProfileContext";
import type { IGameTransaction } from "@/contexts/ProfileContext/types";

const GameTransactionTable: React.FC = () => {
  const { gameTransactions, loading, error } = useProfileContext();
  const [displayedTransactions, setDisplayedTransactions] = useState<
    IGameTransaction[]
  >([]);
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 5;

  useEffect(() => {
    updateDisplayedTransactions(gameTransactions, currentPage);
  }, [gameTransactions, currentPage]);

  const updateDisplayedTransactions = (
    transactions: IGameTransaction[],
    page: number,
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
            <th>BET</th>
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
                <div className="content-wrapper">
                  <Image
                    width={16}
                    height={16}
                    src="/assets/img/app/coin.svg"
                    alt="Chips"
                  />
                  <span>{transaction.amount.toFixed(2)}</span>
                </div>
              </td>
              <td
                className={`result ${
                  transaction.way.toLocaleUpperCase() === "INCOMING"
                    ? "win"
                    : "Bet"
                }`}
              >
                {transaction.way === "INCOMING" ? "WIN" : "BET"}
              </td>
              <td className={transaction.way === "INCOMING" ? "profit" : "Bet"}>
                <div className="content-wrapper">
                  <Image
                    width={16}
                    height={16}
                    src="/assets/img/app/coin.svg"
                    alt="Chips"
                  />
                  {transaction.way === "INCOMING" ? "+" : "-"}
                  {transaction.amount.toFixed(2)}
                </div>
              </td>
              <td>{new Date(transaction.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pagination-container">
        <div className="pagination">
          <div className="page-info">
            PAGE {currentPage} / {totalPages}
          </div>
          <Button onClick={handleNext} disabled={currentPage === totalPages}>
            NEXT
          </Button>
          <Button onClick={handlePrevious} disabled={currentPage === 1}>
            PREVIOUS
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GameTransactionTable;
