interface TransactionCashierMethodsInterface {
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
    onDeposit: number;
    onWithdraw: number;
  };
  metadata: TransactionCashierMethodsInterface;
};

interface WalletCryptoMethodType extends TransactionCashierMethodsInterface {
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

type CashierMethodsDataType = Record<
  "CRYPTO" | "SKINS" | "FIAT",
  {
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
>;

export type {
  CryptoAddressResponseType,
  RequiredWagerResponseType,
  TransactionCashierMethodsInterface,
  WalletCryptoMethodType,
  CashierMethodsDataType,
};
