import { api } from "@/config/api";

const joinRain = async () => {
  return await api.post("/chat/rain/join");
};

const tipRain = async (amount: number) => {
  return await api.post("/chat/rain/tip", { amount });
};

export { joinRain, tipRain };
