import { api } from "@/config/api";
import type {
  ICryptoAddress,
  IRequiredWager,
  IWalletMethods,
  IWithdrawCrypto,
} from "@/contexts/WalletContext/types";
import { EWithdrawFeeLevel } from "@/contexts/WalletContext/types";
import type { ISearchUser } from "@/features/user/types";
import type { APIResponse } from "@/types/api";

const tipUser = async ({
  amount,
  userId,
}: {
  amount: number;
  userId: string;
}): Promise<APIResponse<null>> => {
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

const makeCryptoWithdraw = async ({
  method,
  amount,
  address,
  feeLevel,
}: {
  method: IWalletMethods;
  amount: number;
  address: string;
  feeLevel: EWithdrawFeeLevel;
}) => {
  let realFeeLevel: string;

  switch (feeLevel) {
    case EWithdrawFeeLevel.HIGH:
      realFeeLevel = "HIGH";
      break;
    case EWithdrawFeeLevel.MEDIUM:
      realFeeLevel = "MEDIUM";
      break;
    case EWithdrawFeeLevel.LOW:
      realFeeLevel = "LOW";
      break;
    default:
      realFeeLevel = "MEDIUM";
  }

  return (
    await api.post<APIResponse<IWithdrawCrypto>>(`/fireblocks/withdraw`, {
      amount,
      address,
      method: method.key,
      feeLevel: realFeeLevel,
    })
  ).data;
};

const getRequiredWager = async () => {
  return (await api.get<APIResponse<IRequiredWager>>("user/required-wager"))
    .data;
};

const getEstimatedFee = async ({ key }: { key: string }) => {
  return (
    await api.get<APIResponse<Record<string, number>>>(
      `/fireblocks/estimated-fees?assetId=${key}`,
    )
  ).data;
};

const searchUser = async (nameOrId: string) => {
  return (await api.get<APIResponse<ISearchUser[]>>(`user/users/${nameOrId}`))
    .data;
};

const redeemPromoCode = async (code: string) => {
  return (await api.post<APIResponse<null>>(`promocode/redeem`, { code })).data;
};

export {
  getCryptoAddressForMethod,
  getEstimatedFee,
  getMethods,
  getRequiredWager,
  makeCryptoWithdraw,
  redeemPromoCode,
  searchUser,
  tipUser,
};
