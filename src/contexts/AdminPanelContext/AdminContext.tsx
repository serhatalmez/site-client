"use client";
import React, { createContext, useContext, useCallback } from "react";

import { useAppContext } from "@/contexts/AppContext";

import { IAdminContextProps } from "@/contexts/AdminPanelContext/types";

import {
  creditOrRemoveBalanceUser,
  creditPrizeRain,
  fetchAllUsers,
  fetchCashierTransactionsFromUser,
  fetchDataFromUser,
  fetchDataFromUserName,
  fetchGameTransactionsFromUser,
  sendMessageAsSystem,
  setBanUser,
  setLockWithdrawUser,
  setMuteUser,
} from "@/features/adminPanel/domain";
import { IUser } from "@/features/user/types";
import { ICashierTransaction, IGameTransaction } from "../ProfileContext/types";
import { useRouter } from "next/navigation";

const AdminContext = createContext<IAdminContextProps | null>(null);

const AdminContextProvider = ({ children }: { children: React.ReactNode }) => {
  const onFetchAllUsers = useCallback(async (): Promise<IUser[]> => {
    return await fetchAllUsers();
  }, []);

  const onFetchDataFromUser = useCallback((userId: string) => {
    fetchDataFromUser(userId);
  }, []);

  const onFetchDataFromUserName = useCallback(
    async (name: string): Promise<IUser[]> => {
      return await fetchDataFromUserName(name);
    },
    []
  );

  const onFetchGameTransactionsFromUser = useCallback(
    async (userId: string): Promise<IGameTransaction[]> => {
      return await fetchGameTransactionsFromUser(userId);
    },
    []
  );

  const onFetchCashierTransactionsFromUser = useCallback(
    async (userId: string): Promise<ICashierTransaction[]> => {
      return await fetchCashierTransactionsFromUser(userId);
    },
    []
  );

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
      minutes: number,
      isPermanent: boolean,
      description: string
    ) => {
      setBanUser(userId, isBan, minutes, isPermanent, description);
    },
    []
  );

  const onSetMuteUser = useCallback(
    (
      userId: string,
      isMute: boolean,
      minutes: number,
      isPermanent: boolean,
      description: string
    ) => {
      setMuteUser(userId, isMute, minutes, isPermanent, description);
    },
    []
  );

  const onSetLockWithdrawUser = useCallback(
    (
      userId: string,
      amount: number,
      minutes: number,
      isPermanent: boolean,
      description: string
    ) => {
      setLockWithdrawUser(userId, amount, minutes, isPermanent, description);
    },
    []
  );

  const onCreditPrizeRain = useCallback((balance: number) => {
    creditPrizeRain(balance);
  }, []);

  const onSendMessageAsSystem = useCallback((message: string, room: string) => {
    sendMessageAsSystem(message, room);
  }, []);

  const router = useRouter();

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
        onFetchDataFromUserName,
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
