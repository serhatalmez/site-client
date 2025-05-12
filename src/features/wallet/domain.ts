import { api } from "@/config/api";
import type { ISearchUser } from "@/features/user/types";
import type {
  CryptoAddressResponseType,
  RequiredWagerResponseType,
  WalletMethodType,
  WithdrawFeeLevelEnum,
} from "@/features/wallet/types";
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
  return (await api.get<APIResponse<WalletMethodType[]>>("wallet/methods"))
    .data;
};

const getCryptoAddressForMethod = async ({ key }: { key: string }) => {
  return (
    await api.get<APIResponse<CryptoAddressResponseType>>(
      `/fireblocks/${key}/address`,
    )
  ).data;
};

const makeCryptoWithdraw = async ({
  methodKey,
  amount,
  address,
  feeLevel,
}: {
  methodKey: string;
  amount: number;
  address: string;
  feeLevel: WithdrawFeeLevelEnum;
}) => {
  return (
    await api.post<APIResponse<null>>(`/fireblocks/withdraw`, {
      amount,
      address,
      method: methodKey,
      feeLevel,
    })
  ).data;
};

const getRequiredWager = async () => {
  return (
    await api.get<APIResponse<RequiredWagerResponseType>>("user/required-wager")
  ).data;
};

const getEstimatedFee = async ({ key }: { key: string }) => {
  return (
    await api.get<APIResponse<Record<WithdrawFeeLevelEnum, number>>>(
      `/fireblocks/estimated-fees?assetId=${key}`,
    )
  ).data;
};

const searchUser = async (nameOrId: string) => {
  return (await api.get<APIResponse<ISearchUser[]>>(`user/users/${nameOrId}`))
    .data;
};

const redeemPromoCode = async ({ code }: { code: string }) => {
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
