import {
  Leaderboard,
  LeaderboardRaffle,
  TicketInfo,
} from "@/contexts/LeaderBoardContext/types";
import { create } from "zustand";

interface ILeaderboardStore {
  loading: boolean;
  isRaffle: boolean;
  leaderboard: Leaderboard | LeaderboardRaffle | null;
  raffleEndDate: string;
  leaderboardEndDate: string;
  ticketInfo: TicketInfo | null;
}

const useLeaderboardStore = create<ILeaderboardStore>((set) => ({
  loading: true,
  isRaffle: false,
  leaderboard: null,
  raffleEndDate: "",
  leaderboardEndDate: "",
  ticketInfo: null,
}));

export { useLeaderboardStore };
