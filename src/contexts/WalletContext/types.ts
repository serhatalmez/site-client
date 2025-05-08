export enum EWithdrawFeeLevel {
  HIGH = "HIGH",
  MEDIUM = "MEDIUM",
  LOW = "LOW",
}

interface ICryptoAddress {
  address: string;
  qrCode: string;
}

interface IWithdrawCrypto {
  success: boolean;
}

interface IRequiredWager {
  wagered: number;
  wagerToWithdraw: number;
}

import type { SkinsbackGame } from "@/features/skinsback/types";

interface IWalletContextProps {
  methods: IWalletMethods[];
  getCryptoAddressForMethod: (
    method: IWalletMethods,
  ) => Promise<ICryptoAddress>;
  makeSkinsbackDeposit: (game: SkinsbackGame) => Promise<{
    success: boolean;
    data: { url: string };
  }>;
  makeCryptoWithdraw: (
    method: IWalletMethods,
    amount: number,
    address: string,
    feeLevel: EWithdrawFeeLevel,
  ) => Promise<{ success: boolean }>;
  getRequiredWager: () => Promise<IRequiredWager>;
  getEstimatedFee: (key: string) => Promise<Record<EWithdrawFeeLevel, number>>;
}

interface IWalletMethods {
  id: number;
  name: string;
  icon: string;
  key: string;
  providerKey: string;
  parentMethodKey?: string;
  disabledCashierMethods: string[];
  metadata?:
    | {
        type: "CRYPTO";
        network: string;
        networkIcon: string;
      }
    | {
        type: "FIAT";
        defaultCurrency: string;
      };
  multipliers: {
    onDeposit: number;
    onWithdraw: number;
  };
  minAmount: {
    onDeposit: number;
    onWithdraw: number;
  };
  maxAmount: {
    onDeposit: number;
    onWithdraw: number;
  };
  coinData?: {
    networkFee: number;
    coinPrice: number;
  };
}

export type {
  ICryptoAddress,
  IRequiredWager,
  IWalletContextProps,
  IWalletMethods,
  IWithdrawCrypto,
};
