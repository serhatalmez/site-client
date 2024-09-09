import { api } from "@/config/api";
import { Leaderboard, LeaderboardRaffle } from "@/contexts/LeaderBoardContext/types";

import { APIResponse } from "@/types/api";

const getLeaderboard = async () => {
  return (await api.get<APIResponse<Leaderboard>>("/leaderboard/top")).data;
};

const getRaffleBoard = async () => {
  return (await api.get<APIResponse<LeaderboardRaffle>>("/raffle/leaderboard")).data;
};

export { getLeaderboard, getRaffleBoard };
