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

const getRaffleBoard = async () => {
  return (await api.get<APIResponse<LeaderboardRaffle>>("/raffle/leaderboard"))
    .data;
};

const getTicketInfo = async () => {
  return (await api.get<APIResponse<TicketInfo>>("/raffle/ticket-info")).data;
};

export { getLeaderboard, getRaffleBoard, getTicketInfo };
