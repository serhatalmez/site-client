import React, { useState, useEffect, useCallback } from "react";
import { api } from "@/config/api";
import { FaCircleNotch, FaBomb, FaCoins } from "react-icons/fa";
import { games } from "@/constants/games";

interface Transaction {
  id: number;
  type: string;
  way: "INCOMING" | "OUTGOING";
  amount: number;
  status: string;
  xpGained: number;
  gameId: number;
  createdAt: string;
  transactionGameType: string;
}

interface TransactionTableProps {
  endpoint: string;
}

const GameTransactionTable: React.FC<TransactionTableProps> = ({
  endpoint,
}) => {
  const [allTransactions, setAllTransactions] = useState<Transaction[]>([]);
  const [displayedTransactions, setDisplayedTransactions] = useState<
    Transaction[]
  >([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const ITEMS_PER_PAGE = 5;
  const FETCH_LIMIT = 25;

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(
        `${endpoint}?limit=${FETCH_LIMIT}&offset=0`
      );
      if (response.data.success) {
        const fetchedTransactions = response.data.data;
        setAllTransactions(fetchedTransactions);
        setTotalItems(fetchedTransactions.length);
        updateDisplayedTransactions(fetchedTransactions, 1);
      } else {
        setError("Failed to fetch transactions");
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
      setError("An error occurred while fetching transactions");
    }
    setLoading(false);
  }, [endpoint]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const updateDisplayedTransactions = (
    transactions: Transaction[],
    page: number
  ) => {
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    setDisplayedTransactions(transactions.slice(startIndex, endIndex));
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => {
        const newPage = prev - 1;
        updateDisplayedTransactions(allTransactions, newPage);
        return newPage;
      });
    }
  };

  const handleNext = () => {
    const maxPage = Math.ceil(allTransactions.length / ITEMS_PER_PAGE);
    if (currentPage < maxPage) {
      setCurrentPage((prev) => {
        const newPage = prev + 1;
        updateDisplayedTransactions(allTransactions, newPage);
        return newPage;
      });
    }
  };

  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

  const getGameIcon = (gameType: string) => {
    const game = games.find((g) => g.name.toUpperCase() === gameType);
    if (game) {
      return <game.icon />;
    }
  };

  if (loading) {
    return <div className="loading">Loading transactions...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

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
                <FaCoins className="coin-icon" />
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
                <FaCoins className="coin-icon" />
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
