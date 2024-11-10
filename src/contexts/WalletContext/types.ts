import { SkinsbackGame } from "@/features/skinsback/types";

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

interface IWalletContextProps {
  methods: IWalletMethods[];
  getCryptoAddressForMethod: (
    method: IWalletMethods
  ) => Promise<ICryptoAddress>;
  makeSkinsbackDeposit: (game: SkinsbackGame) => Promise<{
    success: boolean;
    data: { url: string };
  }>;
  makeCryptoWithdraw: (
    method: IWalletMethods,
    amount: number,
    address: string
  ) => Promise<{ success: boolean }>;
  getRequiredWager: () => Promise<IRequiredWager>;
}

interface IWalletMethods {
  id: number;
  name: string;
  icon: string;
  key: string;
  providerKey: string;
  disabledCashierMethods: string[];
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
  coinData: {
    networkFee: number;
    coinPrice: number;
  };
  isOmniBus: boolean;
}

export type {
  IWalletMethods,
  IWalletContextProps,
  ICryptoAddress,
  IWithdrawCrypto,
  IRequiredWager,
};
