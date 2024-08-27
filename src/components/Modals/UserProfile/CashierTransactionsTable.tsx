import React, { useState, useEffect, useCallback } from "react";
import { api } from "@/config/api";
import { FaCoins, FaArrowUp, FaArrowDown } from "react-icons/fa";
import Image from "next/image";

interface Transaction {
  id: number;
  type: string;
  way: "INCOMING" | "OUTGOING";
  amount: number;
  status: string;
  createdAt: string;
}

interface TransactionTableProps {
  endpoint: string;
}

const CashierTransactionTable: React.FC<TransactionTableProps> = ({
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
  const FETCH_LIMIT = 30;

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(
        `${endpoint}?way=OUTGOING&limit=${FETCH_LIMIT}&offset=0`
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
            <th>TYPE</th>
            <th>ID</th>
            <th>AMOUNT</th>
            <th>STATUS</th>
            <th>WAY</th>
            <th>TIME</th>
          </tr>
        </thead>
        <tbody>
          {displayedTransactions.map((transaction) => (
            <tr key={transaction.id}>
              <td>{transaction.type}</td>   
              <td>{transaction.id}</td>
              <td>
                <span>
                  <Image
                    width={30}
                    height={30}
                    src="/assets/img/app/chips.svg"
                    alt="Chips"
                  />
                </span>
                {transaction.amount.toFixed(2)}
              </td>
              <td className={`status ${transaction.status.toLowerCase()}`}>
                {transaction.status}
              </td>
              <td>
                {transaction.way === "INCOMING" ? (
                  <FaArrowDown className="incoming" />
                ) : (
                  <FaArrowUp className="outgoing" />
                )}
                {transaction.way}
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

export default CashierTransactionTable;
