import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

import type { AdventDayInterface, AdventItemInterface } from "./types";

const getAdventDays = async () => {
  return (await api.get<APIResponse<AdventDayInterface[]>>(`/advent/days`))
    .data;
};

const getAdventCase = async () => {
  return (await api.get<APIResponse<AdventItemInterface[]>>(`/advent/case`))
    .data;
};

const claimAdventPrize = async () => {
  return (await api.post<APIResponse<AdventItemInterface>>(`/advent/claim`))
    .data;
};

export { claimAdventPrize, getAdventCase, getAdventDays };
