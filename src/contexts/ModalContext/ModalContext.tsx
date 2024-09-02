"use client";

import { createContext, useContext, useState } from "react";

import { IModalContextProps, IModalData } from "@/contexts/ModalContext/types";
import { EModalType } from "@/contexts/ModalContext/constants";

const ModalContext = createContext<IModalContextProps>({
  openedModals: {
    [EModalType.REDEEM_AFFILIATE]: false,
    [EModalType.PROFILE]: false,
    [EModalType.CASE_SELECTOR]: false,
    [EModalType.KYC]: false,
    [EModalType.ENABLE_TWO_FACTOR]: false,
  },
  toggleModal: () => {},
  data: {
    [EModalType.REDEEM_AFFILIATE]: {
      code: "",
    },
    [EModalType.KYC]: {
      token: "",
    },
  },
});

const ModalContextProvider = ({ children }: { children: React.ReactNode }) => {
  const initalOpenedModals = {
    [EModalType.REDEEM_AFFILIATE]: false,
    [EModalType.PROFILE]: false,
    [EModalType.CASE_SELECTOR]: false,
    [EModalType.KYC]: false,
    [EModalType.ENABLE_TWO_FACTOR]: false,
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
