"use client";

import { createContext, useContext, useEffect, useState } from "react";

import { IModalContextProps, IModalData } from "@/contexts/ModalContext/types";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useAppContext } from "../AppContext";

const ModalContext = createContext<IModalContextProps | undefined>(undefined);

const ModalContextProvider = ({ children }: { children: React.ReactNode }) => {
  const { me } = useAppContext();

  const initalOpenedModals = {
    [EModalType.REDEEM_AFFILIATE]: false,
    [EModalType.PROFILE]: false,
    [EModalType.CASE_SELECTOR]: false,
    [EModalType.KYC]: false,
    [EModalType.ENABLE_TWO_FACTOR]: false,
    [EModalType.VERIFY_TWO_FACTOR]: false,
    [EModalType.OPEN_REWARD_CASE]: false,
    [EModalType.TIP_USER]: false,
    [EModalType.BLOCK_USER]: false,
    [EModalType.CASHIER]: false,
    [EModalType.CRYPTO]: false,
    [EModalType.SELFBAN]: false,
  };

  const [openedModals, setOpenedModals] =
    useState<Record<EModalType, boolean>>(initalOpenedModals);

  const [data, setData] = useState<IModalData>({
    [EModalType.REDEEM_AFFILIATE]: {
      code: "",
    },
    [EModalType.KYC]: {
      token: "",
    },
    [EModalType.CASHIER]: {
      type: "DEPOSIT",
    },
    [EModalType.CRYPTO]: {
      type: "DEPOSIT",
      method: null,
      cryptoAddress: null,
    },
  });

  const toggleModal = (
    key: EModalType,
    action?: "open" | "close",
    _data?: any
  ) => {
    const currentModal = openedModals[key] === true;
    let state =
      action === "open" ? true : action === "close" ? false : !currentModal;

    setOpenedModals({ ...initalOpenedModals, [key]: state });

    if (_data) {
      setData({
        ...data,
        [key]: _data,
      });
    }
  };

  useEffect(() => {
    if (!me?.twoFactorNeeded) return;

    toggleModal(EModalType.VERIFY_TWO_FACTOR, "open");
  }, [me?.twoFactorNeeded]);

  return (
    <ModalContext.Provider
      value={{
        openedModals,
        toggleModal,
        data,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};

const useModalContext = () => {
  return useContext(ModalContext) as Required<IModalContextProps>;
};

export { ModalContext, ModalContextProvider, useModalContext };
