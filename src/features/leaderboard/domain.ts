import { api } from "@/config/api";
import type {
  Leaderboard,
  LeaderboardRaffle,
  TicketInfo,
} from "@/contexts/LeaderBoardContext/types";
import type { APIResponse } from "@/types/api";

const getLeaderboard = async () => {
  return (await api.get<APIResponse<Leaderboard>>("/leaderboard/top")).data;
};

const getLastRaffleBoard = async () => {
  return (
    await api.get<APIResponse<LeaderboardRaffle>>("/raffle/leaderboard/last")
  ).data;
};

const getTicketInfo = async () => {
  return (await api.get<APIResponse<TicketInfo>>("/raffle/ticket-info")).data;
};

export { getLastRaffleBoard, getLeaderboard, getTicketInfo };
