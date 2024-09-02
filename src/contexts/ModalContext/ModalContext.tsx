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
  },
  toggleModal: () => {},
  data: {
    [EModalType.REDEEM_AFFILIATE]: {
      code: "",
    },
  },
});

const ModalContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [openedModals, setOpenedModals] = useState<Record<EModalType, boolean>>(
    {
      [EModalType.REDEEM_AFFILIATE]: false,
      [EModalType.PROFILE]: false,
      [EModalType.CASE_SELECTOR]: false,
      [EModalType.KYC]: false,
    }
  );

  const [data, setData] = useState<IModalData>({
    [EModalType.REDEEM_AFFILIATE]: {
      code: "",
    },
  });

  const toggleModal = (
    key: EModalType,
    action?: "open" | "close",
    data?: any
  ) => {
    const currentModal = openedModals[key] === true;
    let state =
      action === "open" ? true : action === "close" ? false : !currentModal;

    setOpenedModals({
      ...openedModals,
      [key]: state,
    });

    if (data) {
      setData({
        ...data,
        [key]: data,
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
