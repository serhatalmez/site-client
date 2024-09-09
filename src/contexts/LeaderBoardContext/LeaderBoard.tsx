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
      console.log(
        `${isRaffle ? "Raffle" : "Regular"} Leaderboard response:`,
        response
      );

      if (isRaffle) {
        if (isValidRaffleResponse(response)) {
          const formattedResponse: LeaderboardRaffle = {
            lastUpdated: response.endDate,
            entries: response.entries.map((entry, index) => ({
              userId: entry.userId,
              displayName: entry.user.displayName,
              ticket: entry.tickets,
              rank: index + 1,
              avatar: entry.user.avatar,
              level: entry.user.xp,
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
      console.error(
        `Error fetching ${isRaffle ? "raffle" : "regular"} leaderboard:`,
        error
      );
      if (error instanceof Error) {
        setError(
          `An error occurred while fetching the ${isRaffle ? "raffle" : "regular"} leaderboard: ${error.message}`
        );
      } else {
        setError(
          `An unknown error occurred while fetching the ${isRaffle ? "raffle" : "regular"} leaderboard`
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

// Helper function to validate LeaderboardResponse
function isValidLeaderboardResponse(response: any): response is Leaderboard {
  return (
    typeof response.lastUpdated === "string" &&
    Array.isArray(response.entries) &&
    response.entries.every(isValidLeaderboardEntry)
  );
}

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

// Updated helper function to validate RaffleResponse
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
  return (
    typeof response.endDate === "string" &&
    Array.isArray(response.entries) &&
    response.entries.every(
      (entry: any) =>
        typeof entry.userId === "string" &&
        typeof entry.tickets === "number" &&
        typeof entry.totalWageredDuring === "number" &&
        typeof entry.user === "object" &&
        typeof entry.user.displayName === "string" &&
        typeof entry.user.avatar === "string" &&
        typeof entry.user.xp === "number"
    )
  );
}
