"use client";
import React, { createContext, useContext, useCallback } from "react";

import { useAppContext } from "@/contexts/AppContext";

import { IAdminContextProps } from "@/contexts/AdminPanelContext/types";

import {
  creditOrRemoveBalanceUser,
  creditPrizeRain,
  fetchCashierTransactionsFromUser,
  fetchDataFromUser,
  fetchDataFromUserName,
  fetchGameTransactionsFromUser,
  getAllStaticsByTime,
  getStaticsByTime,
  getUserAffiliate,
  sendMessageAsSystem,
  setBanUser,
  setLockWithdrawUser,
  setMuteUser,
  setUserRole,
} from "@/features/adminPanel/domain";
import { IUser } from "@/features/user/types";
import { ICashierTransaction, IGameTransaction } from "../ProfileContext/types";
import {
  EActivityPeriod,
  EActivitySubType,
  EActivityType,
} from "@/features/adminPanel/types";
import { IAffiliate } from "@/features/affiliates/types";

const AdminContext = createContext<IAdminContextProps | null>(null);

const AdminContextProvider = ({ children }: { children: React.ReactNode }) => {
  const { isStaff, isOwner } = useAppContext();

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

  const onSetUserRole = useCallback(
    async (userId: string, role: string): Promise<IUser> => {
      const response = await setUserRole(userId, role);
      return response.data;
    },
    []
  );

  const onCreditPrizeRain = useCallback((balance: number) => {
    creditPrizeRain(balance);
  }, []);

  const onSendMessageAsSystem = useCallback((message: string, room: string) => {
    sendMessageAsSystem(message, room);
  }, []);

  const onFetchStaticsByTime = useCallback(
    async (
      type: EActivityType,
      timeKey: string,
      period: EActivityPeriod,
      subType?: EActivitySubType
    ): Promise<{
      success: boolean;
      data: {
        type: EActivityType;
        subType?: string;
        timeKey: string;
        period: EActivityPeriod;
        value: number;
      };
    }> => {
      if (isOwner) {
        return await getStaticsByTime(type, timeKey, period, subType);
      }
      return {
        success: false,
        data: {
          type: EActivityType.GAMES,
          timeKey: "",
          period: EActivityPeriod.HOURLY,
          value: 0,
        },
      };
    },
    [isOwner]
  );

  const onFetchAllStaticsByTime = (
    timeKey: string,
    period: EActivityPeriod
  ) => {
    if (isOwner) {
      getAllStaticsByTime(timeKey, period);
    }
  };

  const onFetchAffliatesFromUser = async (
    userId: string
  ): Promise<IAffiliate> => {
    const response = await getUserAffiliate(userId);
    return response.data;
  };

  if (!isStaff) {
    return <>{children}</>;
  }
  return (
    <AdminContext.Provider
      value={{
        onFetchAffliatesFromUser,
        onSetUserRole,
        onFetchDataFromUser,
        onFetchGameTransactionsFromUser,
        onFetchCashierTransactionsFromUser,
        onCreditOrRemoveBalanceUser,
        onSetBanUser,
        onSetMuteUser,
        onSetLockWithdrawUser,
        onCreditPrizeRain,
        onSendMessageAsSystem,
        onFetchStaticsByTime,
        onFetchAllStaticsByTime,
        isOwner,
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
