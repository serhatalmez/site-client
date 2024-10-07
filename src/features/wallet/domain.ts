import { api } from "@/config/api";

const tipUser = async (amount: number, userId: string) => {
  return await api.post("wallet/tip", { amount, userId });
};

export { tipUser };
  