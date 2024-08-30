import React, { useState, useEffect } from "react";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import Image from "next/image";
import { CashierTransaction } from "@/contexts/UserContext/types";
import { useProfileContext } from "@/contexts/UserContext/UserContext";
import "@/components/Modals/UserProfile/Tables/TransactionTable.scss";

const CashierTransactionTable: React.FC = () => {
  const { cashierTransactions, loading, error } = useProfileContext();
  const [displayedTransactions, setDisplayedTransactions] = useState<
    CashierTransaction[]
  >([]);
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 5;

  useEffect(() => {
    updateDisplayedTransactions(cashierTransactions, currentPage);
  }, [cashierTransactions, currentPage]);

  const updateDisplayedTransactions = (
    transactions: CashierTransaction[],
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
    const maxPage = Math.ceil(cashierTransactions.length / ITEMS_PER_PAGE);
    if (currentPage < maxPage) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const totalPages = Math.ceil(cashierTransactions.length / ITEMS_PER_PAGE);

  if (loading) return <div>Loading transactions...</div>;
  if (error) return <div>Error: {error}</div>;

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
