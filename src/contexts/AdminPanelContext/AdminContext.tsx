import React, { createContext, useContext, useCallback, useMemo } from "react";

import { useAppContext } from "@/contexts/AppContext";

import { IAdminContextProps } from "@/contexts/AdminPanelContext/types";

import {
  fetchCashierTransactionsFromUser,
  fetchDataFromUser,
  fetchGameTransactionsFromUser,
} from "@/features/adminPanel/domain";

const AdminContext = createContext<IAdminContextProps | null>(null);

const AdminContextProvider = ({ children }: { children: React.ReactNode }) => {
  const { me } = useAppContext();

  const isStaff =
    me?.role && ["ADMINISTRATOR", "MODERATOR", "OWNER"].includes(me.role);

  const onFetchDataFromUser = useCallback(
    (userId: string) => {
      if (isStaff) {
        fetchDataFromUser(userId);
      }
    },
    [isStaff]
  );

  const onFetchGameTransactionsFromUser = useCallback(
    (userId: string) => {
      if (isStaff) {
        fetchGameTransactionsFromUser(userId);
      }
    },
    [isStaff]
  );

  const onFetchCashierTransactionsFromUser = useCallback(
    (userId: string) => {
      if (isStaff) {
        fetchCashierTransactionsFromUser(userId);
      }
    },
    [isStaff]
  );

  if (!isStaff) {
    return <>{children}</>;
  }

  return (
    <AdminContext.Provider
      value={{
        onFetchDataFromUser,
        onFetchGameTransactionsFromUser,
        onFetchCashierTransactionsFromUser,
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
