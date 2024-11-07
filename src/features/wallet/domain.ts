import { api } from "@/config/api";
import {
  ICryptoAddress,
  IWalletMethods,
  IWithdrawCrypto,
  IRequiredWager,
} from "@/contexts/WalletContext/types";
import { APIResponse } from "@/types/api";

const tipUser = async (amount: number, userId: string) => {
  return await api.post("wallet/tip", { amount, userId });
};

const getMethods = async () => {
  return (await api.get<APIResponse<IWalletMethods[]>>("wallet/methods")).data;
};

const getCryptoAddressForMethod = async (method: IWalletMethods) => {
  return (
    await api.get<APIResponse<ICryptoAddress>>(
      `fireblocks/${method.key}/address`
    )
  ).data;
};

const makeCryptoWithdraw = async (
  method: IWalletMethods,
  amount: number,
  address: string,
  feeLevel: "LOW" | "MEDIUM" | "HIGH"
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

export {
  tipUser,
  getMethods,
  getCryptoAddressForMethod,
  makeCryptoWithdraw,
  getRequiredWager,
};
