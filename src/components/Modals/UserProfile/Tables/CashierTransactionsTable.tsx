import "@/components/Modals/UserProfile/Tables/TransactionTable.scss";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { FaArrowDown, FaArrowUp } from "react-icons/fa";

import { Button } from "@/components/Button";
import { useProfileContext } from "@/contexts/ProfileContext";
import type { ICashierTransaction } from "@/contexts/ProfileContext/types";

const CashierTransactionTable: React.FC = () => {
  const { cashierTransactions, loading, error } = useProfileContext();
  const [displayedTransactions, setDisplayedTransactions] = useState<
    ICashierTransaction[]
  >([]);
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 5;

  useEffect(() => {
    updateDisplayedTransactions(cashierTransactions, currentPage);
  }, [cashierTransactions, currentPage]);

  const updateDisplayedTransactions = (
    transactions: ICashierTransaction[],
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
                <div className="content-wrapper">
                  <Image
                    width={16}
                    height={16}
                    src="/assets/img/app/coin.svg"
                    alt="Chips"
                  />
                  <span>{(transaction.amount ?? 0).toFixed(2)}</span>
                </div>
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

export default CashierTransactionTable;
