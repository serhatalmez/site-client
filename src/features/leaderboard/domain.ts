import { api } from "@/config/api";
import type {
  CreatorLeaderboard,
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

const getCreatorLeaderboard = async () => {
  return (
    await api.get<APIResponse<CreatorLeaderboard>>(
      "/affiliate/leaderboard/referrals",
    )
  ).data;
};

const getOwnCreatorLeaderboard = async () => {
  return (
    await api.get<APIResponse<CreatorLeaderboard>>(
      "/affiliate/leaderboard/referrals/own",
    )
  ).data;
};

export {
  getCreatorLeaderboard,
  getLastRaffleBoard,
  getLeaderboard,
  getOwnCreatorLeaderboard,
  getTicketInfo,
};
