import { api } from "@/config/api";
import type {
  EWithdrawSpeed,
  ICryptoAddress,
  IRequiredWager,
  IWalletMethods,
  IWithdrawCrypto,
} from "@/contexts/WalletContext/types";
import type { IMinUser } from "@/features/user/types";
import type { APIResponse } from "@/types/api";

const tipUser = async (amount: number, userId: string) => {
  return api.post("wallet/tip", { amount, userId });
};

const getMethods = async () => {
  return (await api.get<APIResponse<IWalletMethods[]>>("wallet/methods")).data;
};

const getCryptoAddressForMethod = async (method: IWalletMethods) => {
  return (
    await api.get<APIResponse<ICryptoAddress>>(
      `fireblocks/${method.key}/address`,
    )
  ).data;
};

const makeCryptoWithdraw = async (
  method: IWalletMethods,
  amount: number,
  address: string,
  feeLevel: EWithdrawSpeed,
) => {
  return (
    await api.post<APIResponse<IWithdrawCrypto>>(`/fireblocks/withdraw`, {
      amount,
      address,
      method: method.key,
      feeLevel,
    })
  ).data;
};

const getRequiredWager = async () => {
  return (await api.get<APIResponse<IRequiredWager>>("user/required-wager"))
    .data;
};

const searchUser = async (nameOrId: string) => {
  return (await api.get<APIResponse<IMinUser>>(`user/users/${nameOrId}`)).data;
};

export {
  getCryptoAddressForMethod,
  getMethods,
  getRequiredWager,
  makeCryptoWithdraw,
  searchUser,
  tipUser,
};
