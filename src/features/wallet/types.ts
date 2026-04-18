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

interface BaseTransactionMetadataInterface {
  name: string;
  icon: string;
  acceptedPaymentMethods: Omit<
    BaseTransactionMetadataInterface,
    "acceptedPaymentMethods"
  >[];
  disabledCountries?: string[];
  enabledCountries?: string[];
  currency?: string;
  description?: string;
  sortWeight?: number;
  groups?: string[];
}

interface CryptoTransactionMetadataInterface extends BaseTransactionMetadataInterface {
  type: "CRYPTO";
  network: string;
  networkIcon: string;
}

interface FiatTransactionMetadataInterface extends BaseTransactionMetadataInterface {
  type: "FIAT";
  defaultCurrency: string;
}

type TransactionMetadataType =
  | BaseTransactionMetadataInterface
  | CryptoTransactionMetadataInterface
  | FiatTransactionMetadataInterface;

type MethodType = {
  coinData?:
    | {
        coinPrice: number;
      }
    | undefined;
  id: string;
  key: string;
  provider:
    | "CSGOLD"
    | "FIREBLOCKS"
    | "SKINSBACK"
    | "KINGUIN"
    | "NICHECLEAR"
    | "PULSE"
    | "VERSOLITE"
    | "SWAPPED";
  category: "CRYPTO" | "SKINS" | "FIAT";
  subCategory: string | null;
  disabledCashierMethods: ("DEPOSIT" | "WITHDRAW")[];
  minAmount: {
    onWithdraw: number;
    onDeposit: number;
  };
  withdrawFeeInfo?: {
    hasFee: boolean;
    freeAmount: number;
    unclearedAmount: number;
    sameMethodRemaining: number;
  };
  metadata: TransactionMetadataType;
};

interface WalletCryptoMethodType extends MethodType {
  networks: {
    id: string;
    key: string;
    icon: string;
    name: string;
    coinData?: {
      coinPrice: number;
    };
  }[];
}

interface FeaturedAndNormalMethodInterface {
  featured: {
    group: {
      id: string;
      name: string;
      image: string;
      sortWeight: number;
    };
    methods: MethodType[];
  }[];
  normal: MethodType[];
}

type WalletMethodsType = Record<
  "CRYPTO" | "SKINS" | "FIAT",
  FeaturedAndNormalMethodInterface
>;

export { WithdrawFeeLevelEnum };

export type {
  CryptoAddressResponseType,
  RequiredWagerResponseType,
  WalletMethodsType,
  MethodType,
  WalletCryptoMethodType,
  CryptoTransactionMetadataInterface,
  FeaturedAndNormalMethodInterface,
};
