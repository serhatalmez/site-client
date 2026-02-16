import type { SortingState } from "@tanstack/react-table";

import { api } from "@/config/api";
import type {
  CashierMethodsDataType,
  CryptoAddressResponseType,
  RequiredWagerResponseType,
  WithdrawFeeLevelEnum,
} from "@/features/wallet/types";
import type { APIResponse } from "@/types/api";
import { isBrowser } from "@/utils/is-browser";

import type {
  ICashierTransactionResponse,
  IGameTransactionResponse,
} from "../profile/types";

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
  return (
    await api.get<APIResponse<CashierMethodsDataType>>(
      `wallet/methods?region=${region}`,
    )
  ).data;
};

const getDailyBonusCap = async () => {
  return (await api.get<APIResponse<number>>("wallet/daily-bonus-cap")).data;
};

const getCryptoAddressForMethod = async ({ key }: { key: string }) => {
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
    await api.get<APIResponse<RequiredWagerResponseType>>(
      "wallet/required-wager",
    )
  ).data;
};

const getEstimatedFee = async ({ key }: { key: string }) => {
  return (
    await api.get<APIResponse<Record<WithdrawFeeLevelEnum, number>>>(
      `/fireblocks/estimated-fees?assetId=${key}`,
    )
  ).data;
};

const redeemPromoCode = async ({ code }: { code: string }) => {
  return (await api.post<APIResponse<null>>(`promocode/redeem`, { code })).data;
};

const redeemVersoliteGiftcard = async (code: string) => {
  return (
    await api.post<APIResponse<null>>(`versolite/giftcard/redeem`, { code })
  ).data;
};

const getSwappedWidgetUrl = async (method?: string, countryCode?: string) => {
  return (
    await api.get<APIResponse<{ url: string }>>(`/swapped/widget-url`, {
      params: {
        method,
        countryCode,
      },
    })
  ).data;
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

const getGameTransactions = async (
  page: number,
  pageSize: number,
  sortFields: SortingState,
  type: string,
) => {
  if (!isBrowser()) {
    return;
  }

  const searchParams = new URLSearchParams({
    limit: pageSize.toString(),
    page: (page - 1).toString(),
    ...(sortFields.length > 0 && {
      sortBy: sortFields[0].id,
      sortType: sortFields[0].desc ? "desc" : "asc",
    }),
  });

  if (type) {
    searchParams.append("type", type === "SPIN" ? "ROULETTE" : type);
  }

  return (
    await api.get<APIResponse<IGameTransactionResponse>>(
      `/wallet/transactions/games?${searchParams}`,
    )
  ).data;
};

const getCashierTransactions = async (
  page: number,
  pageSize: number,
  sortFields: SortingState,
  types: string[],
) => {
  if (!isBrowser()) {
    return;
  }

  const searchParams = new URLSearchParams({
    limit: pageSize.toString(),
    page: (page - 1).toString(),
    ...(sortFields.length > 0 && {
      sortBy: sortFields[0].id,
      sortType: sortFields[0].desc ? "desc" : "asc",
    }),
  });

  if (types.length > 0) {
    searchParams.append("type", types.join(","));
  }

  return (
    await api.get<APIResponse<ICashierTransactionResponse>>(
      `/wallet/transactions/cashier?${searchParams}`,
    )
  ).data;
};

export {
  getCashierTransactions,
  getCryptoAddressForMethod,
  getDailyBonusCap,
  getEstimatedFee,
  getGameTransactions,
  getMethods,
  getRequiredWager,
  getSwappedWidgetUrl,
  makeCryptoWithdraw,
  makeNicheclearDeposit,
  redeemPromoCode,
  redeemVersoliteGiftcard,
  tipUser,
};
