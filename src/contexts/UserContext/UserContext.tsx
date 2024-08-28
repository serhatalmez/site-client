import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CashierTransaction, GameTransaction } from '@/contexts/UserContext/types';
import { getCashierTransactions, getGameTransactions } from '@/features/profile/domain';

interface ProfileContextType {
  cashierTransactions: CashierTransaction[];
  gameTransactions: GameTransaction[];
  loading: boolean;
  error: string | null;
  fetchTransactions: () => Promise<void>;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const useProfileContext = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfileContext must be used within a ProfileContextProvider');
  }
  return context;
};

interface ProfileContextProviderProps {
  children: ReactNode;
}

export const ProfileContextProvider: React.FC<ProfileContextProviderProps> = ({ children }) => {
  const [cashierTransactions, setCashierTransactions] = useState<CashierTransaction[]>([]);
  const [gameTransactions, setGameTransactions] = useState<GameTransaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = async () => {
    setLoading(true);
    setError(null);
    try {
      const [cashierResponse, gameResponse] = await Promise.all([
        getCashierTransactions(),
        getGameTransactions()
      ]);

      if (cashierResponse.success && gameResponse.success) {
        setCashierTransactions(cashierResponse.data);
        setGameTransactions(gameResponse.data);
      } else {
        setError('Failed to fetch transactions');
      }
    } catch (error) {
      console.error('Error fetching transactions:', error);
      setError('An error occurred while fetching transactions');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const value = {
    cashierTransactions,
    gameTransactions,
    loading,
    error,
    fetchTransactions,
  };

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
};