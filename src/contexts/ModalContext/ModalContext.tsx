"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { EModalType } from "@/contexts/ModalContext/constants";
import type {
  IModalContextProps,
  IModalData,
} from "@/contexts/ModalContext/types";
import type { ICase } from "@/features/battles/types";

import { useAppContext } from "../AppContext";
import { useAppStore } from "@/features/app/store";
import { useShallow } from "zustand/react/shallow";

const ModalContext = createContext<IModalContextProps | undefined>(undefined);

const ModalContextProvider = ({ children }: { children: React.ReactNode }) => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const initialOpenedModals = Object.fromEntries(
    Object.values(EModalType).map((key) => [key, false]),
  ) as Record<EModalType, boolean>;

  const [openedModals, setOpenedModals] =
    useState<Record<EModalType, boolean>>(initialOpenedModals);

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
    [EModalType.CASE_INSPECTOR]: {
      _case: {} as ICase,
      previous: null,
    },
    [EModalType.OPEN_REWARD_CASE]: {
      response: {
        data: null,
      },
      rank: null,
    },
    [EModalType.SHARE_BATTLE]: {
      battleId: null,
    },
    [EModalType.INFO_BATTLE]: {
      battleId: "",
      eosBlockId: 0,
      serverSeed: "",
      publicSeed: "",
      createdAt: "",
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
      amount: 250,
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
    [EModalType.ROULETTE_INFO]: {
      data: null,
    },
    [EModalType.CRASH_INFO]: {
      data: null,
    },
    [EModalType.CASE_BATTLES_INFO]: {
      data: null,
    },
    [EModalType.PLINKO_INFO]: {
      data: null,
    },
    [EModalType.COINFLIP_INFO]: {
      data: null,
    },
    [EModalType.CHAT_RULES_INFO]: {
      data: null,
    },
    [EModalType.TIP]: {
      data: null,
    },
    [EModalType.LEADERBOARD_RULES]: {
      data: null,
    },
    [EModalType.RAFFLE_RULES]: {
      data: null,
    },
    [EModalType.KYC_INFO]: {
      data: null,
    },
    [EModalType.VISITOR]: {
      data: null,
    },
    [EModalType.XP_BREAKDOWN]: {
      data: null,
    },
  });

  const toggleModal = useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (key: EModalType, action?: "open" | "close", _data?: any) => {
      const currentModal = openedModals[key] === true;

      const state =
        action === "open" ? true : action === "close" ? false : !currentModal;

      // setOpenedModals({ ...initialOpenedModals, [key]: state });
      setOpenedModals((prev) => ({
        ...prev,
        [key]: state,
      }));

      if (_data) {
        setData({
          ...data,
          [key]: _data,
        });
      }
    },
    [data, openedModals],
  );

  useEffect(() => {
    if (!me?.twoFactorNeeded) return;

    toggleModal(EModalType.VERIFY_TWO_FACTOR, "open");
  }, [me?.role, me?.twoFactorNeeded, toggleModal]);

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
