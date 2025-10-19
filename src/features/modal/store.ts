import { create } from "zustand";

import { EModalType } from "@/features/modal/types";

/* eslint-disable @typescript-eslint/no-explicit-any */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ModalStore = {
  modals: Record<EModalType, boolean>;
  datas: Record<EModalType, any>;
  open: (modal: EModalType, data?: any) => void;
  close: (modal: EModalType) => void;
  clearData: (modal: EModalType) => void;
  reset: () => void;
};

const INITIAL_STATE = {
  modals: Object.fromEntries(
    Object.values(EModalType).map((type) => [type, false]),
  ) as Record<EModalType, boolean>,
  datas: Object.fromEntries(
    Object.values(EModalType).map((type) => [type, null]),
  ) as Record<EModalType, any>,
};

export const useModalStore = create<ModalStore>((set) => ({
  modals: INITIAL_STATE.modals,
  datas: INITIAL_STATE.datas,

  open: (modal, data) =>
    set((state) => ({
      modals: { ...state.modals, [modal]: true },
      datas: data ? { ...state.datas, [modal]: data } : state.datas,
    })),

  close: (modal) =>
    set((state) => ({
      modals: { ...state.modals, [modal]: false },
      // Keep data during exit animation - will be cleared after animation completes
      datas: state.datas,
    })),

  clearData: (modal) =>
    set((state) => ({
      datas: { ...state.datas, [modal]: null },
    })),

  reset: () =>
    set({
      modals: INITIAL_STATE.modals,
      datas: INITIAL_STATE.datas,
    }),
}));
