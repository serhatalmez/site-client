"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
import type { PropsWithChildren } from "react";
import { createContext, useContext, useState } from "react";

import { EModalType } from "@/features/modal/types";

type Context = {
  modals: Record<EModalType, boolean>;
  datas: Record<EModalType, any>;
  open: (modal: EModalType, data?: any) => void;
  close: (modal: EModalType) => void;
  reset: () => void;
};

const ModalContext = createContext({} as Context);

const INITIAL_STATE = {
  modals: Object.fromEntries(
    Object.values(EModalType).map((type) => [type, false]),
  ) as Record<EModalType, boolean>,
  datas: Object.fromEntries(
    Object.values(EModalType).map((type) => [type, null]),
  ) as Record<EModalType, any>,
};

export const ModalProvider = ({ children }: PropsWithChildren) => {
  const [modals, setModals] = useState<Record<EModalType, boolean>>(
    INITIAL_STATE.modals,
  );

  const [datas, setDatas] = useState<Record<EModalType, any>>(
    INITIAL_STATE.datas,
  );

  const open = (modal: EModalType, data?: any) => {
    setModals((prev) => ({ ...prev, [modal]: true }));
    if (data) {
      setDatas((prev) => ({ ...prev, [modal]: data }));
    }
  };

  const close = (modal: EModalType) => {
    setModals((prev) => ({ ...prev, [modal]: false }));
    setDatas((prev) => ({ ...prev, [modal]: null }));
  };

  const reset = () => {
    setModals(
      Object.fromEntries(
        Object.values(EModalType).map((type) => [type, false]),
      ) as Record<EModalType, boolean>,
    );
    setDatas(
      Object.fromEntries(
        Object.values(EModalType).map((type) => [type, null]),
      ) as Record<EModalType, any>,
    );
  };

  return (
    <ModalContext.Provider
      value={{
        modals,
        datas,
        open,
        close,
        reset,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};

export const useModalContext = () => useContext(ModalContext);
