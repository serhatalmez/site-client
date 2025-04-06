// import { create } from "zustand";
// export enum EModalType {
//   "AUTH_MODAL" = "AUTH_MODAL",
//   "KYC" = "KYC",
// }

// interface ModalState {
//   isOpen: boolean;
//   type: EModalType | null;
//   data: any;
//   openModal: (type: EModalType, data?: any) => void;
//   closeModal: () => void;
// }

// export const useModalStore = create<ModalState>((set) => ({
//   isOpen: false,
//   type: null,
//   data: null,
//   openModal: (type, data) =>
//     set({
//       isOpen: true,
//       type,
//       data: data || null,
//     }),
//   closeModal: () =>
//     set({
//       isOpen: false,
//       type: null,
//       data: null,
//     }),
// }));
