import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

import type { MatchBettingToken } from "./types";

const getToken = async (lang: string) => {
  return (
    await api.get<APIResponse<MatchBettingToken>>("/bet/token", {
      params: {
        lang,
      },
    })
  ).data;
};

export { getToken };
