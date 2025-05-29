import { api } from "@/config/api";

const joinRain = async (captchaToken: string) => {
  return api.post(
    `/rain/join?captchaToken=${encodeURIComponent(captchaToken)}`,
  );
};

const tipRain = async (amount: number) => {
  return api.post("/rain/tip", { amount });
};

export { joinRain, tipRain };
