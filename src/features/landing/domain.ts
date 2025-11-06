import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

import type {
  LeaderboardMinDetails,
  LeaderboardRaffleMinDetails,
} from "../leaderboard/types";
import type { WinsEvent } from "./types";

const getLastDrops = async (limit: number = 20) => {
  return (await api.get<APIResponse<WinsEvent[]>>(`/live/drops?limit=${limit}`))
    .data;
};

const getEvents = async () => {
  return (
    await api.get<
      APIResponse<{
        leaderboard: LeaderboardMinDetails;
        raffle: LeaderboardRaffleMinDetails;
      }>
    >(`/live/events`)
  ).data;
};

export { getEvents, getLastDrops };
