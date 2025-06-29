import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

import type { IRain } from "./types";

const joinRain = async (captchaToken: string) => {
  return api.post(
    `/rain/join?captchaToken=${encodeURIComponent(captchaToken)}`,
  );
};

const tipRain = async (amount: number) => {
  return api.post("/rain/tip", { amount });
};

const fetchInitialRain = async () => {
  return await api.get<APIResponse<IRain>>(`/rain/current`);
};

export { fetchInitialRain, joinRain, tipRain };
