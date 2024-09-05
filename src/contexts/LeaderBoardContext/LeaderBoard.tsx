import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { getLeaderboard } from "@/features/leaderboard/domain";
import {
  Leaderboard,
  LeaderboardContextType,
  LeaderboardEntry,
} from "@/contexts/LeaderBoardContext/types";
import { APIResponse } from "@/types/api";

const LeaderboardContext = createContext<LeaderboardContextType | undefined>(
  undefined
);

export const useLeaderboardContext = () => {
  const context = useContext(LeaderboardContext);
  if (!context) {
    throw new Error(
      "useLeaderboardContext must be used within a LeaderboardContextProvider"
    );
  }
  return context;
};

interface LeaderboardContextProviderProps {
  children: ReactNode;
}

export const LeaderboardContextProvider: React.FC<
  LeaderboardContextProviderProps
> = ({ children }) => {
  const [leaderboard, setLeaderboard] = useState<Leaderboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLeaderboard = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getLeaderboard();
      console.log("Leaderboard response:", response);
      if (
        response &&
        typeof response.lastUpdated === "string" &&
        Array.isArray(response.entries) &&
        response.entries.every(isValidLeaderboardEntry)
      ) {
        setLeaderboard(response);
      } else {
        throw new Error("Invalid response format");
      }
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
      if (error instanceof Error) {
        setError(
          `An error occurred while fetching the leaderboard: ${error.message}`
        );
      } else {
        setError("An unknown error occurred while fetching the leaderboard");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const value: LeaderboardContextType = {
    leaderboard,
    loading,
    error,
    fetchLeaderboard,
  };

  return (
    <LeaderboardContext.Provider value={value}>
      {children}
    </LeaderboardContext.Provider>
  );
};

// Helper function to validate LeaderboardEntry
function isValidLeaderboardEntry(entry: any): entry is LeaderboardEntry {
  return (
    typeof entry.userId === "string" &&
    typeof entry.displayName === "string" &&
    typeof entry.totalWager === "number" &&
    typeof entry.rank === "number" &&
    typeof entry.avatar === "string"
  );
}
