import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from "react";
import {
  getLeaderboard,
  getRaffleBoard,
  getTicketInfo,
} from "@/features/leaderboard/domain";
import {
  Leaderboard,
  LeaderboardRaffle,
  LeaderboardContextType,
  LeaderboardEntry,
  TicketInfo,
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
  const [ticketInfo, setTicketInfo] = useState<TicketInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRaffle, setIsRaffle] = useState(false);
  const [isTicketScreen, setIsTicketScreen] = useState(false);
  const [endDate, setEndDate] = useState<string>("");

  const fetchTicketInfo = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getTicketInfo();
      if (isValidTicketInfo(response)) {
        setTicketInfo(response);
        setEndDate(response.endDate);
      } else {
        throw new Error("Invalid ticket info response format");
      }
    } catch (error) {
      setError(
        `An error occurred while fetching the ticket info: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchRegularLeaderboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getLeaderboard();
      if (isValidLeaderboardResponse(response)) {
        setLeaderboard(response);
        setEndDate(response.endDate);
        setIsRaffle(false);
      } else {
        throw new Error("Invalid regular leaderboard response format");
      }
    } catch (error) {
      setError(
        `An error occurred while fetching the regular leaderboard: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchRaffleBoard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getRaffleBoard();
      if (isValidRaffleResponse(response)) {
        const formattedResponse: LeaderboardRaffle = {
          lastUpdated: new Date().toISOString(),
          endDate: response.endDate,
          entries: response.entries.map((entry, index) => ({
            userId: entry.userId,
            displayName: entry.user.displayName,
            ticket: entry.tickets,
            rank: index + 1,
            avatar: entry.user.avatar,
          })),
        };
        setLeaderboard(formattedResponse);
        setEndDate(response.endDate);
        setIsRaffle(true);
      } else {
        throw new Error("Invalid raffle response format");
      }
    } catch (error) {
      setError(
        `An error occurred while fetching the raffle board: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const toggleTicketScreen = useCallback(() => {
    setIsTicketScreen((prev) => !prev);
  }, []);

  const value: LeaderboardContextType = {
    leaderboard,
    loading,
    error,
    fetchRegularLeaderboard,
    isRaffle,
    fetchTicketInfo,
    ticketInfo,
    isTicketScreen,
    toggleTicketScreen,
    endDate,
    fetchRaffleBoard,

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
function isValidTicketInfo(ticketInfo: any): ticketInfo is TicketInfo {
  if (typeof ticketInfo !== "object" || ticketInfo === null) {
    return false;
  }
  if (typeof ticketInfo.tickets !== "number") {
    return false;
  }
  if (typeof ticketInfo.amountWagered !== "number") {
    return false;
  }
  if (ticketInfo.position !== null && typeof ticketInfo.position !== "number") {
    return false;
  }
  if (typeof ticketInfo.endDate !== "string") {
    return false;
  }
  return true;
}
