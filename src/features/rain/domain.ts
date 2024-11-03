import { api } from "@/config/api";

const joinRain = async () => {
  return api.post("/rain/join");
};

const tipRain = async (amount: number) => {
  return api.post("/rain/tip", { amount });
};

export { joinRain, tipRain };
