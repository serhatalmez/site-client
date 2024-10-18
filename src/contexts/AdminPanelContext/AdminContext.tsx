import React, { createContext, useContext, useCallback, useMemo } from "react";
import { IAdminContext } from "@/contexts/AdminPanelContext/types";
import { useAppContext } from "@/contexts/AppContext";
import { 
  fetchCashierTransactionsFromUser, 
  fetchDataFromUser, 
  fetchGameTransactionsFromUser 
} from "@/features/adminPanel/domain";


const AdminContext = createContext<IAdminContext | null>(null);

export const AdminContextProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { me } = useAppContext();

  // Check if the user has admin privileges
  const isStaff = me?.role && ['ADMINISTRATOR', 'MODERATOR', 'OWNER'].includes(me.role);

  const onFetchDataFromUser = useCallback((userId: string) => {
    if (isStaff) {
      fetchDataFromUser(userId);
    }
  }, [isStaff]);

  const onFetchGameTransactionsFromUser = useCallback((userId: string) => {
    if (isStaff) {
      fetchGameTransactionsFromUser(userId);
    }
  }, [isStaff]);

  const onFetchCashierTransactionsFromUser = useCallback((userId: string) => {
    if (isStaff) {
      fetchCashierTransactionsFromUser(userId);
    }
  }, [isStaff]);

  const value = useMemo(
    () => ({

      onFetchDataFromUser,
      onFetchGameTransactionsFromUser,
      onFetchCashierTransactionsFromUser,
    }),
    [onFetchDataFromUser, onFetchGameTransactionsFromUser, onFetchCashierTransactionsFromUser]
  );

  if (!isStaff) {
    return <>{children}</>;
  }

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
};

export const useAdminContext = (): IAdminContext => {
  const context = useContext(AdminContext);
  if (context === null) {
    throw new Error("useAdminContext must be used within a AdminContextProvider");
  }
  return context;
};

// Export the types
export type { IAdminContext };