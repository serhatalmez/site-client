interface IAdminContextProps {
  onFetchDataFromUser: (userId: string) => void;
  onFetchGameTransactionsFromUser: (userId: string) => void;
  onFetchCashierTransactionsFromUser: (userId: string) => void;
}

export type { IAdminContextProps };
