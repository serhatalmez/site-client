/* eslint-disable @typescript-eslint/no-explicit-any */

import { create } from "zustand";

import type { ICase } from "../battles/types";
import { EModalType, type ModalStore } from "./types";

const initialOpenedModals = Object.fromEntries(
  Object.values(EModalType).map((key) => [key, false]),
) as Record<EModalType, boolean>;

const useModalStore = create<ModalStore>((set) => ({
  openedModals: initialOpenedModals,
  toggleModal: (name, action = "open", data) => {
    const currentModal = initialOpenedModals[name] === true;

    const bool =
      action === "open" ? true : action === "close" ? false : !currentModal;

    set((state) => ({
      openedModals: { ...state.openedModals, [name]: bool },
    }));

    if (data) {
      set((state) => {
        const _data = { ...state.data };
        _data[name] = data;
        return { data: _data };
      });
    }
  },
  data: {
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
      cryptoAddress: undefined,
    },
    [EModalType.CASE_INSPECTOR]: {
      _case: {} as ICase,
      previous: null,
    },
    [EModalType.OPEN_REWARD_CASE]: {
      response: {
        data: undefined,
      },
      rank: undefined,
    },
    [EModalType.SHARE_BATTLE]: {
      battleId: null,
    },
    [EModalType.INFO_BATTLE]: {
      battleId: "",
      createdAt: "",
      serverSeed: "",
      publicSeed: null,
      eosBlockId: null,
    },
    [EModalType.BLOCK_USER]: {
      user: undefined,
    },
    [EModalType.TIP_USER]: {
      user: undefined,
    },
    [EModalType.MANUAL_WITHDRAW]: {
      title: "",
      type: "REQUESTED",
      amount: undefined,
    },
    [EModalType.INSPECT_REWARD_CASE]: {
      response: {
        data: null,
      },
      rank: null,
    },
    [EModalType.VAULT]: {
      amount: "",
    },
    [EModalType["CASE_SELECTOR"]]: undefined,
    [EModalType["PROFILE"]]: undefined,
    [EModalType["ENABLE_TWO_FACTOR"]]: undefined,
    [EModalType["VERIFY_TWO_FACTOR"]]: undefined,
    [EModalType["SELFBAN"]]: undefined,
    [EModalType["MOBILECART"]]: undefined,
    [EModalType["OPEN_RANK_CASE"]]: undefined,
    [EModalType["COINFLIP_CREATE"]]: undefined,
    [EModalType["EVENT"]]: undefined,
    [EModalType["CASE_BATTLES_INFO"]]: undefined,
    [EModalType["CRASH_INFO"]]: undefined,
    [EModalType["ROULETTE_INFO"]]: undefined,
    [EModalType["COINFLIP_INFO"]]: undefined,
    [EModalType["PLINKO_INFO"]]: undefined,
    [EModalType["CHAT_RULES_INFO"]]: undefined,
    [EModalType["TIP"]]: undefined,
    [EModalType["LEADERBOARD_RULES"]]: undefined,
    [EModalType["RAFFLE_RULES"]]: undefined,
    [EModalType["KYC_INFO"]]: undefined,
    [EModalType["VISITOR"]]: undefined,
    [EModalType["XP_BREAKDOWN"]]: undefined,
  },
  setData: (name: EModalType, data: any) => {
    set((state) => {
      const _data = { ...state.data };
      _data[name] = data;
      return { data: _data };
    });
  },
}));

export { useModalStore };
