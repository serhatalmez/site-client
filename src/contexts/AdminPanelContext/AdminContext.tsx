"use client";
import React, { createContext, useContext, useCallback, useMemo } from "react";

import { useAppContext } from "@/contexts/AppContext";

import { IAdminContextProps } from "@/contexts/AdminPanelContext/types";

import {
  creditOrRemoveBalanceUser,
  creditPrizeRain,
  fetchAllUsers,
  fetchCashierTransactionsFromUser,
  fetchDataFromUser,
  fetchGameTransactionsFromUser,
  sendMessageAsSystem,
  setBanUser,
  setLockWithdrawUser,
  setMuteUser,
} from "@/features/adminPanel/domain";
import { IUser } from "@/features/user/types";

const AdminContext = createContext<IAdminContextProps | null>(null);

const AdminContextProvider = ({ children }: { children: React.ReactNode }) => {
  const { isStaff } = useAppContext();

  const onFetchAllUsers = useCallback(async (): Promise<IUser[]> => {
    return await fetchAllUsers();
  }, []);

  const onFetchDataFromUser = useCallback((userId: string) => {
    fetchDataFromUser(userId);
  }, []);

  const onFetchGameTransactionsFromUser = useCallback((userId: string) => {
    fetchGameTransactionsFromUser(userId);
  }, []);

  const onFetchCashierTransactionsFromUser = useCallback((userId: string) => {
    fetchCashierTransactionsFromUser(userId);
  }, []);

  const onCreditOrRemoveBalanceUser = useCallback(
    (userId: string, balance: number, isCredit: boolean) => {
      creditOrRemoveBalanceUser(userId, balance, isCredit);
    },
    []
  );

  const onSetBanUser = useCallback(
    (
      userId: string,
      isBan: boolean,
      untilDate: Date,
      isPermanent: boolean,
      description: string
    ) => {
      setBanUser(userId, isBan, untilDate, isPermanent, description);
    },
    []
  );

  const onSetMuteUser = useCallback(
    (
      userId: string,
      isMute: boolean,
      untilDate: Date,
      isPermanent: boolean,
      description: string
    ) => {
      setMuteUser(userId, isMute, untilDate, isPermanent, description);
    },
    []
  );

  const onSetLockWithdrawUser = useCallback(
    (
      userId: string,
      amount: number,
      untilDate: Date,
      isPermanent: boolean,
      description: string
    ) => {
      setLockWithdrawUser(userId, amount, untilDate, isPermanent, description);
    },
    []
  );

  const onCreditPrizeRain = useCallback((balance: number) => {
    creditPrizeRain(balance);
  }, []);

  const onSendMessageAsSystem = useCallback((message: string, room: string) => {
    sendMessageAsSystem(message, room);
  }, []);

  if (!isStaff) {
    return <>{children}</>;
  }

  return (
    <AdminContext.Provider
      value={{
        onFetchAllUsers,
        onFetchDataFromUser,
        onFetchGameTransactionsFromUser,
        onFetchCashierTransactionsFromUser,
        onCreditOrRemoveBalanceUser,
        onSetBanUser,
        onSetMuteUser,
        onSetLockWithdrawUser,
        onCreditPrizeRain,
        onSendMessageAsSystem,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

const useAdminContext = () => {
  return useContext(AdminContext) as Required<IAdminContextProps>;
};

export { AdminContext, AdminContextProvider, useAdminContext };
