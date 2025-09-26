"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useShallow } from "zustand/react/shallow";

import { BigWin } from "@/components/modals/big-win";
import { CaseInspector } from "@/components/modals/case-inspector";
import { EnableTwoFactor } from "@/components/modals/enable-two-factor";
import { Event } from "@/components/modals/event";
import InfoCardModal from "@/components/modals/info-card-modal";
import { InspectRewardCard } from "@/components/modals/instpect-reward-case";
import { OtherProfile } from "@/components/modals/other-profile";
import { ProvablyFairModal } from "@/components/modals/provably-fair-modal";
import RainTip from "@/components/modals/rain-tip";
import { SelfBan } from "@/components/modals/self-ban";
import { SSOModal } from "@/components/modals/sso-modal";
import { Vault } from "@/components/modals/vault";
import { XPBreakdown } from "@/components/modals/xp-breakdown";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { isBrowser } from "@/utils/is-browser";

import { Cashier } from "./cashier";
import ChangeUsernameReminderModal from "./change-username-reminder-modal";
import { CSGoldLink } from "./csgold-link";
import { PasswordReset } from "./password-reset";
import { PastRaffleWinnersModal } from "./past-raffle-winners";
import RedeemCodeModal from "./redeem-code";
import RulesCardModal from "./rules-card-modal";
import TipModal from "./tip-modal";
import { VerifyTwoFactor } from "./verify-two-factor";

// the order matters for modal priority
const modalPriority = [
  EModalType.CHANGE_USERNAME_REMINDER,
  EModalType.TIP_USER,
  EModalType.PASSWORD_RESET,
];

export default function ModalsWrapper() {
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );
  const router = useRouter();

  const [mounted, setMounted] = useState(false);

  const [opened, setOpened] = useState(false);
  const searchParams = useSearchParams();

  const changeUsernameModal = useModal(EModalType.CHANGE_USERNAME_REMINDER);
  const tipUserModal = useModal(EModalType.TIP_USER);
  const passwordResetModal = useModal(EModalType.PASSWORD_RESET);

  const modalOpenFns = useMemo(
    () => ({
      [EModalType.CHANGE_USERNAME_REMINDER]: changeUsernameModal.openModal,
      [EModalType.TIP_USER]: tipUserModal.openModal,
      [EModalType.PASSWORD_RESET]: passwordResetModal.openModal,
    }),
    [changeUsernameModal, tipUserModal, passwordResetModal],
  );

  useEffect(() => {
    if (opened || !me || !isBrowser()) return;

    const tipParam = searchParams.get("tip");

    const signatureParam = searchParams.get("signature");

    for (let i = 0; i < modalPriority.length; i++) {
      const type = modalPriority[i];
      let shouldOpen = false;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let data: any = undefined;

      switch (type) {
        case EModalType.TIP_USER: {
          if (tipParam) {
            shouldOpen = true;
            data = { userIdentifier: tipParam };
          }
          break;
        }
        case EModalType.CHANGE_USERNAME_REMINDER: {
          const item = localStorage.getItem("ask_for_username_change");
          if (item === undefined || item === null) {
            localStorage.setItem("ask_for_username_change", "true");
          }
          shouldOpen = me.lastUsernameChange === null && item !== "false";
          break;
        }
        case EModalType.PASSWORD_RESET: {
          if (signatureParam) {
            shouldOpen = true;
            data = { signature: signatureParam };
          }
          break;
        }
      }

      if (shouldOpen && type in modalOpenFns) {
        const modalOpenFn = modalOpenFns[type as keyof typeof modalOpenFns];
        if (modalOpenFn) {
          modalOpenFn(data);
          setOpened(true);

          // remove param without reload
          const newParams = new URLSearchParams(searchParams.toString());
          newParams.delete("tip");
          newParams.delete("signature");
          const newUrl =
            window.location.pathname +
            (newParams.toString() ? `?${newParams.toString()}` : "");
          router.replace(newUrl, { scroll: false });

          break;
        }
      }
    }
  }, [me, opened, modalOpenFns, searchParams]);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!mounted) return null; // stops hydration errors

  return createPortal(
    <>
      <ChangeUsernameReminderModal />
      <XPBreakdown />
      <SelfBan />
      <BigWin />
      <OtherProfile />
      <TipModal />
      <CaseInspector />
      <EnableTwoFactor />
      <VerifyTwoFactor />
      <InfoCardModal />
      <RulesCardModal />
      <PastRaffleWinnersModal />
      <Vault />
      <RainTip />
      <ProvablyFairModal />
      <Cashier />
      <SSOModal />
      <Event />
      <InspectRewardCard />
      <RedeemCodeModal />
      <PasswordReset />
      <CSGoldLink />
    </>,
    document.body,
  );
}
