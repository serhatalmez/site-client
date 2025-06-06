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

const getMethods = async (region: string) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return (
    await api.get<APIResponse<WalletMethodType[]>>(
      `wallet/methods?region=${region}`,
    )
  ).data;
};

const getDailyBonusCap = async () => {
  return (await api.get<APIResponse<number>>("wallet/daily-bonus-cap")).data;
};

const getCryptoAddressForMethod = async ({ key }: { key: string }) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return (
    await api.get<APIResponse<CryptoAddressResponseType>>(
      `/fireblocks/address?method=${key}`,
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
    await api.post<APIResponse<null>>(
      `/fireblocks/withdraw?method=${methodKey}`,
      {
        amount,
        address,
        feeLevel,
      },
    )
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

const makeNicheclearDeposit = async ({
  paymentMethod,
  region,
  amount,
  firstName,
  lastName,
  email,
  documentNumber,
}: {
  paymentMethod: string;
  region?: string;
  amount: number;
  email: string;
  firstName: string;
  lastName: string;
  documentNumber?: string;
}) => {
  return (
    await api.post<APIResponse<string>>(
      `/nicheclear/deposit?method=${paymentMethod}`,
      {
        amount,
        email,
        firstName,
        lastName,
        documentNumber,
        region: region,
      },
    )
  ).data;
};

export {
  getCryptoAddressForMethod,
  getDailyBonusCap,
  getEstimatedFee,
  getMethods,
  getRequiredWager,
  makeCryptoWithdraw,
  makeNicheclearDeposit,
  redeemPromoCode,
  searchUser,
  tipUser,
};
