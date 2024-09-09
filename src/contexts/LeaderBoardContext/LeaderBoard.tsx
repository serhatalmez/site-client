import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { getLeaderboard, getRaffleBoard } from "@/features/leaderboard/domain";
import {
  Leaderboard,
  LeaderboardRaffle,
  LeaderboardContextType,
  LeaderboardEntry,
  LeaderboardRaffleEntry,
} from "@/contexts/LeaderBoardContext/types";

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
  const [leaderboard, setLeaderboard] = useState<
    Leaderboard | LeaderboardRaffle | null
  >(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRaffle, setIsRaffle] = useState(false);

  const fetchLeaderboard = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = isRaffle
        ? await getRaffleBoard()
        : await getLeaderboard();

      if (isRaffle) {
        if (isValidRaffleResponse(response)) {
          const formattedResponse: LeaderboardRaffle = {
            lastUpdated: new Date().toISOString(), // Set lastUpdated to current time
            endDate: response.endDate, // Set endDate from the response
            entries: response.entries.map((entry, index) => ({
              userId: entry.userId,
              displayName: entry.user.displayName,
              ticket: entry.tickets,
              rank: index + 1,
              avatar: entry.user.avatar,
            })),
          };
          setLeaderboard(formattedResponse);
        } else {
          throw new Error("Invalid raffle response format");
        }
      } else {
        if (isValidLeaderboardResponse(response)) {
          setLeaderboard(response);
        } else {
          throw new Error("Invalid regular leaderboard response format");
        }
      }
    } catch (error) {
      if (error instanceof Error) {
        setError(
          `An error occurred while fetching the ${
            isRaffle ? "raffle" : "regular"
          } leaderboard: ${error.message}`
        );
      } else {
        setError(
          `An unknown error occurred while fetching the ${
            isRaffle ? "raffle" : "regular"
          } leaderboard`
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, [isRaffle]);

  const toggleLeaderboardType = () => {
    setIsRaffle((prev) => !prev);
  };

  const value: LeaderboardContextType = {
    leaderboard,
    loading,
    error,
    fetchLeaderboard,
    isRaffle,
    toggleLeaderboardType,
  };

  return (
    <LeaderboardContext.Provider value={value}>
      {children}
    </LeaderboardContext.Provider>
  );
};

function isValidLeaderboardResponse(response: any): response is Leaderboard {
  if (typeof response !== "object" || response === null) {
    return false;
  }
  if (typeof response.lastUpdated !== "string") {
    return false;
  }
  if (typeof response.endDate !== "string") {
    return false;
  }
  if (!Array.isArray(response.entries)) {
    return false;
  }
  if (!response.entries.every(isValidLeaderboardEntry)) {
    return false;
  }
  return true;
}

function isValidLeaderboardEntry(entry: any): entry is LeaderboardEntry {
  if (typeof entry !== "object" || entry === null) {
    return false;
  }
  if (typeof entry.userId !== "string") {
    return false;
  }
  if (typeof entry.displayName !== "string") {
    return false;
  }
  if (typeof entry.totalWager !== "number") {
    return false;
  }
  if (typeof entry.rank !== "number") {
    return false;
  }
  if (typeof entry.avatar !== "string") {
    return false;
  }
  return true;
}

function isValidRaffleResponse(response: any): response is {
  endDate: string;
  entries: Array<{
    userId: string;
    tickets: number;
    totalWageredDuring: number;
    user: {
      displayName: string;
      avatar: string;
      xp: number;
    };
  }>;
} {
  if (typeof response !== "object" || response === null) {
    return false;
  }
  if (typeof response.endDate !== "string") {
    return false;
  }
  if (!Array.isArray(response.entries)) {
    return false;
  }
  if (!response.entries.every(isValidRaffleEntry)) {
    return false;
  }
  return true;
}

function isValidRaffleEntry(entry: any): boolean {
  if (typeof entry !== "object" || entry === null) return false;
  if (typeof entry.userId !== "string") return false;
  if (typeof entry.tickets !== "number") return false;
  if (typeof entry.totalWageredDuring !== "number") return false;
  if (typeof entry.user !== "object" || entry.user === null) return false;
  if (typeof entry.user.displayName !== "string") return false;
  if (typeof entry.user.avatar !== "string") return false;
  if (typeof entry.user.xp !== "number") return false;
  return true;
}
