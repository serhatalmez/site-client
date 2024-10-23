import React, { createContext, useContext, useState, useEffect } from "react";

import { useSocketContext } from "@/contexts/SocketContext";

import {
  IProfileContextType,
  ICashierTransaction,
  IGameTransaction,
} from "@/contexts/ProfileContext/types";

import {
  getCashierTransactions,
  getGameTransactions,
  getSumsubToken as getSumsubTokenDomain,
  getKYCStatus as getKYCStatusDomain,
} from "@/features/profile/domain";

import { EKYCLevel } from "@/features/profile/constants";
import { IKYCStatus } from "@/features/profile/types";

const ProfileContext = createContext<IProfileContextType | null>(null);

const ProfileContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { socket } = useSocketContext();

  const [cashierTransactions, setCashierTransactions] = useState<
    ICashierTransaction[]
  >([]);

  const [gameTransactions, setGameTransactions] = useState<IGameTransaction[]>(
    []
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [kycStatus, setKycStatus] = useState<IKYCStatus | null>(null);

  const getKYCStatus = async () => {
    const response = (await getKYCStatusDomain()).data;

    setKycStatus(response.data);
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
      const [cashierResponse, gameResponse] = await Promise.all([
        getCashierTransactions(),
        getGameTransactions(),
      ]);

      if (cashierResponse.success && gameResponse.success) {
        setCashierTransactions(cashierResponse.data);
        setGameTransactions(gameResponse.data);
      } else {
        setError("Failed to fetch transactions");
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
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
        cashierTransactions,
        gameTransactions,
        loading,
        error,
        fetchTransactions,
        getSumsubToken,
        kycStatus,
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
