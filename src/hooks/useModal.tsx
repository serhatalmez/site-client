"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useModalStore } from "@/features/modal/store";
import type { EModalType } from "@/features/modal/types";

const useModal = (modal: EModalType) => {
  const { open, close, datas, modals } = useModalStore((state) => state);

  const openModal = (data?: any) => {
    open(modal, data);
  };

  const closeModal = () => {
    close(modal);
  };

  const data = datas[modal];

  return { openModal, closeModal, data, isOpen: modals[modal] };
};

export { useModal };
