import React, { createContext, useContext, useState, ReactNode } from "react";

import {
  getLeaderboard,
  getRaffleBoard,
  getTicketInfo,
} from "@/features/leaderboard/domain";

import {
  Leaderboard,
  LeaderboardRaffle,
  LeaderboardContextType,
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
  const [isRaffle, setIsRaffle] = useState(false);
  const [isTicketScreen, setIsTicketScreen] = useState(false);
  const [endDate, setEndDate] = useState<string>("");

  const fetchTicketInfo = async () => {
    setLoading(true);

    try {
      const response = await getTicketInfo();

      if (response.success) {
        setTicketInfo(response.data);
      }
    } catch {
      console.log("Could not fetch ticket info");
    } finally {
      setLoading(false);
    }
  };

  const fetchRegularLeaderboard = async () => {
    setLoading(true);

    try {
      const response = await getLeaderboard();

      if (response.success) {
        setLeaderboard(response.data);
        setEndDate(response.data.endDate);
      } else {
        setLeaderboard(null);
      }
    } catch {
      console.log("Could not fetch regular leaderboard");
      setLeaderboard(null);
    } finally {
      setIsRaffle(false);
      setLoading(false);
    }
  };

  const fetchRaffleBoard = async () => {
    setLoading(true);

    try {
      const response = await getRaffleBoard();

      if (response.success) {
        const formattedResponse: LeaderboardRaffle = {
          lastUpdated: new Date().toISOString(),
          endDate: response.data.endDate,
          entries: response.data.entries,
          prize: response.data.prize,
        };

        setLeaderboard(formattedResponse);
        setEndDate(response.data.endDate);
      } else {
        setLeaderboard(null);
      }
    } catch {
      console.log("Could not fetch raffle leaderboard");
      setLeaderboard(null);
    } finally {
      setIsRaffle(true);
      setLoading(false);
    }
  };

  const toggleTicketScreen = () => setIsTicketScreen((prev) => !prev);

  const value: LeaderboardContextType = {
    leaderboard,
    loading,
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
