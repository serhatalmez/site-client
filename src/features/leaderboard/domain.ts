import { api } from "@/config/api";
import { Leaderboard } from "@/contexts/LeaderBoardContext/types";

import { APIResponse } from "@/types/api";

const getLeaderboard = async () => {
  return (await api.get<APIResponse<Leaderboard>>("/leaderboard/top")).data;
};

export { getLeaderboard };
