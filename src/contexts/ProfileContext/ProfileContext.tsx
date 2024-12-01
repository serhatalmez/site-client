"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

import type {
  ICashierTransaction,
  IGameTransaction,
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
import type { IKYCStatus } from "@/features/profile/types";

const ProfileContext = createContext<IProfileContextType | null>(null);

const ProfileContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { socket } = useSocketContext();

  const [statistics, setStatistics] = useState<IStatistics>({
    affiliateClaims: 0,
    affiliateRevenue: 0,
    biggestWin: 0,
    rewardsClaimed: 0,
    totalDeposited: 0,
    totalWagered: 0,
  });

  const [cashierTransactions, setCashierTransactions] = useState<
    ICashierTransaction[]
  >([]);

  const [gameTransactions, setGameTransactions] = useState<IGameTransaction[]>(
    [],
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [kycStatus, setKycStatus] = useState<IKYCStatus | null>(null);

  const getKYCStatus = async () => {
    const response = (await getKYCStatusDomain()).data;

    setKycStatus(response.data);
  };

  const setAgreedToTerms = async (): Promise<boolean> => {
    try {
      await acceptTerms();
      return true;
    } catch {
      return false;
    }
  };

  useEffect(() => {
    socket.on("refetch_kyc", getKYCStatus);

    getKYCStatus();

    return () => {
      socket.off("refetch_kyc", getKYCStatus);
    };
  }, [socket]);

  const getSumsubToken = async (level: EKYCLevel) => {
    return (await getSumsubTokenDomain(level)).data.data;
  };

  const fetchTransactions = async () => {
    setLoading(true);
    setError(null);
    try {
      const [cashierResponse, gameResponse, statisticsResponse] =
        await Promise.all([
          getCashierTransactions(),
          getGameTransactions(),
          getStatistics(),
        ]);

      if (
        cashierResponse.success &&
        gameResponse.success &&
        statisticsResponse.success
      ) {
        setCashierTransactions(cashierResponse.data);
        setGameTransactions(gameResponse.data);
        setStatistics(statisticsResponse.data);
      } else {
        setError("Failed to fetch transactions");
      }
    } catch {
      setError("An error occurred while fetching transactions");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <ProfileContext.Provider
      value={{
        statistics,
        cashierTransactions,
        gameTransactions,
        loading,
        error,
        fetchTransactions,
        getSumsubToken,
        kycStatus,
        setAgreedToTerms,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
};

const useProfileContext = () => {
  return useContext(ProfileContext) as Required<IProfileContextType>;
};

export { ProfileContext, ProfileContextProvider, useProfileContext };
