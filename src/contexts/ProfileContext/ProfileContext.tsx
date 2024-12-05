"use client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import React, { createContext, useContext } from "react";

import type {
  IProfileContextType,
  IStatistics,
} from "@/contexts/ProfileContext/types";
import { useSocketContext } from "@/contexts/SocketContext";
import type { EKYCLevel } from "@/features/profile/constants";
import {
  acceptTerms,
  getCashierTransactions,
  getGameTransactions,
  getKYCStatus as getKYCStatusDomain,
  getStatistics,
  getSumsubToken as getSumsubTokenDomain,
} from "@/features/profile/domain";

const ProfileContext = createContext<IProfileContextType | null>(null);

const QUERY_KEYS = {
  KYC_STATUS: "kycStatus",
  STATISTICS: "statistics",
  CASHIER_TRANSACTIONS: "cashierTransactions",
  GAME_TRANSACTIONS: "gameTransactions",
} as const;

const ProfileContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { socket } = useSocketContext();
  const queryClient = useQueryClient();

  const { data: kycStatus = null } = useQuery({
    queryKey: [QUERY_KEYS.KYC_STATUS],
    queryFn: async () => {
      const response = await getKYCStatusDomain();
      return response.data.data;
    },
  });

  const { data: statistics = defaultStatistics, refetch: refetchStatistics } =
    useQuery({
      queryKey: [QUERY_KEYS.STATISTICS],
      queryFn: async () => {
        const response = await getStatistics();
        return response.data;
      },
    });

  const {
    data: cashierTransactions = [],
    isLoading: cashierLoading,
    error: cashierError,
    refetch: refetchCashierTransactions,
  } = useQuery({
    queryKey: [QUERY_KEYS.CASHIER_TRANSACTIONS],
    queryFn: async () => {
      const response = await getCashierTransactions();
      return response.data;
    },
  });

  const {
    data: gameTransactions = [],
    isLoading: gameLoading,
    error: gameError,
    refetch: refetchGameTransactions,
  } = useQuery({
    queryKey: [QUERY_KEYS.GAME_TRANSACTIONS],
    queryFn: async () => {
      const response = await getGameTransactions();
      return response.data;
    },
  });

  React.useEffect(() => {
    const handleKycRefetch = () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.KYC_STATUS] });
    };

    socket.on("refetch_kyc", handleKycRefetch);

    return () => {
      socket.off("refetch_kyc", handleKycRefetch);
    };
  }, [socket, queryClient]);

  const getSumsubToken = React.useCallback(async (level: EKYCLevel) => {
    return (await getSumsubTokenDomain(level)).data.data;
  }, []);

  const setAgreedToTerms = React.useCallback(async (): Promise<boolean> => {
    try {
      await acceptTerms();
      return true;
    } catch {
      return false;
    }
  }, []);

  const fetchTransactions = React.useCallback(async () => {
    await Promise.all([
      refetchStatistics(),
      refetchCashierTransactions(),
      refetchGameTransactions(),
    ]);
  }, [refetchStatistics, refetchCashierTransactions, refetchGameTransactions]);

  const loading = cashierLoading || gameLoading;
  const error = cashierError || gameError;

  const value: IProfileContextType = React.useMemo(
    () => ({
      statistics,
      cashierTransactions,
      gameTransactions,
      loading,
      error: error ? "An error occurred while fetching data" : null,
      getSumsubToken,
      kycStatus,
      setAgreedToTerms,
      fetchTransactions,
    }),
    [
      statistics,
      cashierTransactions,
      gameTransactions,
      loading,
      error,
      getSumsubToken,
      kycStatus,
      setAgreedToTerms,
      fetchTransactions,
    ],
  );

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
};

const defaultStatistics: IStatistics = {
  affiliateClaims: 0,
  affiliateRevenue: 0,
  biggestWin: 0,
  rewardsClaimed: 0,
  totalDeposited: 0,
  totalWagered: 0,
};

const useProfileContext = () => {
  return useContext(ProfileContext) as Required<IProfileContextType>;
};

export { ProfileContext, ProfileContextProvider, useProfileContext };
