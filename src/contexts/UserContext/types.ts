interface GameTransaction {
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

interface CashierTransaction {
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

export type { GameTransaction, CashierTransaction, TransactionTableProps };
