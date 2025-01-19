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

const getCreatorLeaderboard = async () => {
  const response = await fetch(
    "https://api.csgold.bet/affiliate/leaderboard/referrals",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        key: "22bc0ebcc55748a43c88daf225543735e10e90028f481415db33fbc9d43156c5",
        after: 0,
        before: Date.now(),
        type: "WAGER",
      }),
    },
  );

  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  const data = await response.json();
  return data.data;
};

export {
  getCreatorLeaderboard,
  getLastRaffleBoard,
  getLeaderboard,
  getTicketInfo,
};
