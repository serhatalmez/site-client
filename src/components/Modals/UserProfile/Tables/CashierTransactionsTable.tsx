import React, { useEffect } from "react";

import DataTable from "@/components/ui/datatable";
import { useProfileContext } from "@/contexts/ProfileContext";

interface IDisplayedTransaction {
  id: number;
  type: string;
  way: "INCOMING" | "OUTGOING";
  amount?: number;
  status: string;
  time: string;
  [key: string]: unknown;
}

const CashierTransactionTable: React.FC = () => {
  const { cashierTransactions, loading } = useProfileContext();
  const [editedTransactions, setEditedTransactions] = React.useState<
    IDisplayedTransaction[]
  >([]);
  const ITEMS_PER_PAGE = 5;

  useEffect(() => {
    if (cashierTransactions.length === 0) return;
    const edited = cashierTransactions.map((transaction) => {
      return {
        id: transaction.id,
        type: transaction.type,
        way: transaction.way,
        amount: transaction.amount,
        status: transaction.status,
        time: timeFormatter(transaction.createdAt),
      };
    });
    setEditedTransactions(edited);
  }, [cashierTransactions]);

  const timeFormatter = (time: string) => {
    const date = new Date(time);
    return date.toLocaleString();
  };

  return (
    <div className="size-full px-4">
      {loading && <div>Loading...</div>}
      <DataTable
        titles={["Type", "ID", "Amount", "Way", "Time", "Status"]}
        data={editedTransactions}
        itemsPerPage={ITEMS_PER_PAGE}
      />
    </div>
  );
};

export default CashierTransactionTable;
