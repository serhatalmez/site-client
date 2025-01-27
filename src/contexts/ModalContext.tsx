"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
import type { PropsWithChildren } from "react";
import { createContext, useContext, useState } from "react";

export enum EModalType {
  "CASE_SELECTOR" = "CASE_SELECTOR",
  "REDEEM_AFFILIATE" = "REDEEM_AFFILIATE",
  "KYC" = "KYC",
  "PROFILE" = "PROFILE",
  "ENABLE_TWO_FACTOR" = "ENABLE_TWO_FACTOR",
  "VERIFY_TWO_FACTOR" = "VERIFY_TWO_FACTOR",
  "OPEN_REWARD_CASE" = "OPEN_REWARD_CASE",
  "TIP_USER" = "TIP_USER",
  "BLOCK_USER" = "BLOCK_USER",
  "CASHIER" = "CASHIER",
  "CRYPTO" = "CRYPTO",
  "SELFBAN" = "SELFBAN",
  "MOBILECART" = "MOBILECART",
  "CASE_INSPECTOR" = "CASE_INSPECTOR",
  "SHARE_BATTLE" = "SHARE_BATTLE",
  "INFO_BATTLE" = "INFO_BATTLE",
  "OPEN_RANK_CASE" = "OPEN_RANK_CASE",
  "MANUAL_WITHDRAW" = "MANUAL_WITHDRAW",
  "COINFLIP_CREATE" = "COINFLIP_CREATE",
  "INSPECT_REWARD_CASE" = "INSPECT_REWARD_CASE",
  "EVENT" = "EVENT",
  "VAULT" = "VAULT",
  "CASE_BATTLES_INFO" = "CASE_BATTLES_INFO",
  "CRASH_INFO" = "CRASH_INFO",
  "ROULETTE_INFO" = "ROULETTE_INFO",
  "COINFLIP_INFO" = "COINFLIP_INFO",
  "PLINKO_INFO" = "PLINKO_INFO",
  "CHAT_RULES_INFO" = "CHAT_RULES_INFO",
  "TIP" = "TIP",
  "LEADERBOARD_RULES" = "LEADERBOARD_RULES",
  "RAFFLE_RULES" = "RAFFLE_RULES",
  "KYC_INFO" = "KYC_INFO",
  "VISITOR" = "VISITOR",
  "XP_BREAKDOWN" = "XP_BREAKDOWN",
  "BIG_WIN" = "BIG_WIN",
  "OTHER_PROFILE" = "OTHER_PROFILE",
  "PROVABLY_FAIR" = "PROVABLY_FAIR",
  "MUTE_USER" = "MUTE_USER",
  "CASE_INFO" = "CASE_INFO",
  "INFO_MODAL" = "INFO_MODAL",
}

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
