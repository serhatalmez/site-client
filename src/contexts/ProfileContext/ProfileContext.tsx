import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

import {
  CashierTransaction,
  GameTransaction,
} from "@/contexts/ProfileContext/types";

import {
  getCashierTransactions,
  getGameTransactions,
  getSumsubToken as getSumsubTokenDomain,
  getKYCStatus as getKYCStatusDomain,
} from "@/features/profile/domain";
import { EKYCLevel } from "@/features/profile/constants";
import { IKYCStatus } from "@/features/profile/types";
import { useSocketContext } from "../SocketContext";

interface ProfileContextType {
  cashierTransactions: CashierTransaction[];
  gameTransactions: GameTransaction[];
  loading: boolean;
  error: string | null;
  kycStatus: IKYCStatus | null;
  fetchTransactions: () => Promise<void>;
  getSumsubToken: (level: EKYCLevel) => Promise<string>;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const useProfileContext = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error(
      "useProfileContext must be used within a ProfileContextProvider"
    );
  }
  return context;
};

interface ProfileContextProviderProps {
  children: ReactNode;
}

export const ProfileContextProvider: React.FC<ProfileContextProviderProps> = ({
  children,
}) => {
  const { socket } = useSocketContext();

  const [cashierTransactions, setCashierTransactions] = useState<
    CashierTransaction[]
  >([]);
  const [gameTransactions, setGameTransactions] = useState<GameTransaction[]>(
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
  }, []);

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
