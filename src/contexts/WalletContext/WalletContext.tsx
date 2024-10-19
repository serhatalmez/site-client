/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { 
  getMethods, 
  getCryptoAddressForMethod as getCryptoAddressForMethodDomain,
  makeCryptoWithdraw as makeCryptoWithdrawDomain,
} from "@/features/wallet/domain";

import {
  IWalletMethods,
  IWalletContextProps,
  ICryptoAddress
} from "@/contexts/WalletContext/types";
import { 
  makeSkinsbackDeposit as makeSkinsbackDepositDomain,
} from "@/features/skinsback/domains";

const WalletContext = createContext<IWalletContextProps>({
  methods: [],
  getCryptoAddressForMethod: async () => {
    return {
      address: "",
      qr_code: "",
    };
  },
  makeSkinsbackDeposit: async () => {
    return {
      success: false,
      data: {
        url: "",
      },
    };
  },
  makeCryptoWithdraw: async () => {
    return {
      success: false,
    }
  },
});

const WalletContextProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [methods, setMethods] = useState<IWalletMethods[]>([]);

  const getCryptoAddressForMethod = async (method: IWalletMethods): Promise<ICryptoAddress> => {
    const response = await getCryptoAddressForMethodDomain(method);
    return {
      address: response.data.address,
      qr_code: response.data.qr_code,
    };
  };

  const makeSkinsbackDeposit = async () => {
    const response = await makeSkinsbackDepositDomain();
    return {
      success: response.success,
      data: {
        url: response.data.url,
      },
    };
  };

  const makeCryptoWithdraw = async (method: IWalletMethods, amount: number, address: string) => {
    const response = await makeCryptoWithdrawDomain(method, amount, address);
    return {
      success: response.success,
    };
  };

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await getMethods();
      setMethods(data.reverse());
    };

    fetchData();
  }, []);


  return (
    <WalletContext.Provider
      value={{
        methods,
        getCryptoAddressForMethod,
        makeSkinsbackDeposit,
        makeCryptoWithdraw,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};

const useWalletContext = () => {
  return useContext(WalletContext) as Required<IWalletContextProps>;
};

export { WalletContext, WalletContextProvider, useWalletContext };
