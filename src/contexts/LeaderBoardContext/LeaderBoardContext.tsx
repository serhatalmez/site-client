"use client";

import type { ReactNode } from "react";
import React, { createContext, useContext, useState } from "react";

import type {
  Leaderboard,
  LeaderboardContextType,
  LeaderboardRaffle,
  TicketInfo,
} from "@/contexts/LeaderBoardContext/types";
import {
  getLeaderboard,
  getRaffleBoard,
  getTicketInfo,
} from "@/features/leaderboard/domain";

const LeaderboardContext = createContext<LeaderboardContextType | undefined>(
  undefined,
);

export const useLeaderboardContext = () => {
  const context = useContext(LeaderboardContext);
  if (!context) {
    throw new Error(
      "useLeaderboardContext must be used within a LeaderboardContextProvider",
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
  const [raffleEndDate, setRaffleEndDate] = useState("");
  const [leaderboardEndDate, setLeaderboardEndDate] = useState("");
  const fetchTicketInfo = async () => {
    setLoading(true);

    try {
      const response = await getTicketInfo();

      if (response.success) {
        setTicketInfo(response.data);
      }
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
        setLeaderboardEndDate(response.data.endDate);
      } else {
        setLeaderboard(null);
      }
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
        setRaffleEndDate(response.data.endDate);
      } else {
        setLeaderboard(null);
      }
    } catch {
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
    raffleEndDate,
    leaderboardEndDate,
    fetchRaffleBoard,
  };

  return (
    <LeaderboardContext.Provider value={value}>
      {children}
    </LeaderboardContext.Provider>
  );
};
