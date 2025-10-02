import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

import type { MatchBettingToken } from "./types";

const getToken = async () => {
  return (await api.get<APIResponse<MatchBettingToken>>("/bet/token")).data;
};

export { getToken };
