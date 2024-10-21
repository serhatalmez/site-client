interface IAdminContextProps {
  onFetchAllUsers: () => void;
  onFetchDataFromUser: (userId: string) => void;
  onFetchGameTransactionsFromUser: (userId: string) => void;
  onFetchCashierTransactionsFromUser: (userId: string) => void;
  onCreditOrRemoveBalanceUser: (
    userId: string,
    balance: number,
    isCredit: boolean
  ) => void;
  onSetBanUser: (
    userId: string,
    isBan: boolean,
    untilDate: Date,
    isPermanent: boolean,
    description: string
  ) => void;
  onSetMuteUser: (
    userId: string,
    isMute: boolean,
    untilDate: Date,
    isPermanent: boolean,
    description: string
  ) => void;
  onSetLockWithdrawUser: (
    userId: string,
    amount: number,
    untilDate: Date,
    isPermanent: boolean,
    description: string
  ) => void;
  onCreditPrizeRain: (amount: number) => void;
  onSendMessageAsSystem: (message: string, room: string) => void;
}

export type { IAdminContextProps };
