import { api } from "@/config/api";

const tipUser = async (amount: number, userId: string) => {
  return await api.post("wallet/tip", { amount, userId });
};

const blockUser = async (userId: string) => {
  return await api.post("user/me/blockUser", { userId });
};

export { tipUser, blockUser };
