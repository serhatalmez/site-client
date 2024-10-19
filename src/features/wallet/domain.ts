import { api } from "@/config/api";
import { ICryptoAddress, IWalletMethods } from "@/contexts/WalletContext/types";
import { APIResponse } from "@/types/api";

const tipUser = async (amount: number, userId: string) => {
  return await api.post("wallet/tip", { amount, userId });
};

const getMethods = async () => {
  return (await api.get<APIResponse<IWalletMethods[]>>("wallet/methods"))
    .data;
};

const getCryptoAddressForMethod = async (method: IWalletMethods) => {
  return (await api.get<APIResponse<ICryptoAddress>>(`fireblocks/${method.key}/address`)).data;   
};

export { tipUser, getMethods, getCryptoAddressForMethod };
