interface ICryptoAddress {
  address: string;
  qr_code: string;
}

interface IWalletContextProps {
  methods: IWalletMethods[];
  getCryptoAddressForMethod: (method: IWalletMethods) => Promise<ICryptoAddress>;
  makeSkinsbackDeposit: () => Promise<{ success: boolean, data: { url: string } }>;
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
  }
  min_amount: {
    onDeposit: number;
    onWithdraw: number;
  }
  max_amount: {
    onDeposit: number;
    onWithdraw: number;
  }
}


export type { IWalletMethods, IWalletContextProps, ICryptoAddress };