interface TransactionMetadataInterface {
  type: "CRYPTO" | "FIAT";
  name: string;
  icon: string;
  description?: string;
  network: string;
  networkIcon: string;
  defaultCurrency: string;
  sortWeight?: number;
  acceptedPaymentMethods?: {
    name: string;
    icon: string;
  }[];
}

enum WithdrawFeeLevelEnum {
  HIGH = "HIGH",
  MEDIUM = "MEDIUM",
  LOW = "LOW",
}

interface CryptoAddressResponseType {
  address: string;
  qrCode: string;
}

interface RequiredWagerResponseType {
  wagered: number;
  wagerToWithdraw: number;
}

interface WalletMethodType {
  id: string;
  key: string;
  provider: string;
  category: string;
  subCategory: string;
  disabledCashierMethods: string[];
  metadata: TransactionMetadataInterface;
  subCatagory: string;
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

interface WalletCryptoMethodType extends WalletMethodType {
  networks: {
    id: string;
    key: string;
    icon: string;
    name: string;
    coinData?: {
      networkFee: number;
      coinPrice: number;
    };
  }[];
}

export { WithdrawFeeLevelEnum };

  export type {
    CryptoAddressResponseType,
    RequiredWagerResponseType,
    TransactionMetadataInterface,
    WalletCryptoMethodType,
    WalletMethodType
  };

