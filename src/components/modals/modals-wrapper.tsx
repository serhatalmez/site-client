"use client";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";
import { AnimatePresence } from "motion/react";

// Modal registry: map modal type to component (use dynamic import for heavy/rare modals)
const modalRegistry: Partial<Record<EModalType, React.ComponentType<object>>> =
  {
    [EModalType.CHANGE_USERNAME_REMINDER]: dynamic(() =>
      import("@/components/modals/change-username-reminder").then(
        (m) => m.default,
      ),
    ),
    [EModalType.TIP_USER]: dynamic(() =>
      import("@/components/modals/tip-modal").then((m) => m.default),
    ),
    [EModalType.BIG_WIN]: dynamic(() =>
      import("@/components/modals/big-win").then((m) => m.default),
    ),
    [EModalType.CASE_INSPECTOR]: dynamic(() =>
      import("@/components/modals/case-inspector").then((m) => m.default),
    ),
    [EModalType.ENABLE_TWO_FACTOR]: dynamic(() =>
      import("@/components/modals/enable-two-factor").then((m) => m.default),
    ),
    [EModalType.INFO_MODAL]: dynamic(() =>
      import("@/components/modals/info-card-modal").then((m) => m.default),
    ), // Not in enum
    [EModalType.INSPECT_REWARD_CASE]: dynamic(() =>
      import("@/components/modals/inspect-reward-case").then((m) => m.default),
    ),
    [EModalType.OTHER_PROFILE]: dynamic(() =>
      import("@/components/modals/other-profile").then((m) => m.default),
    ),
    [EModalType.PROVABLY_FAIR]: dynamic(() =>
      import("@/components/modals/provably-fair-modal").then((m) => m.default),
    ),
    [EModalType.RAIN_TIP]: dynamic(() =>
      import("@/components/modals/rain-tip").then((m) => m.default),
    ),
    [EModalType.SELFBAN]: dynamic(() =>
      import("@/components/modals/self-ban").then((m) => m.default),
    ),
    [EModalType.SSO_MODAL]: dynamic(() =>
      import("@/components/modals/sso-modal").then((m) => m.default),
    ),
    [EModalType.VAULT]: dynamic(() =>
      import("@/components/modals/vault").then((m) => m.default),
    ),
    [EModalType.XP_BREAKDOWN]: dynamic(() =>
      import("@/components/modals/xp-breakdown").then((m) => m.default),
    ),
    [EModalType.CASHIER]: dynamic(() =>
      import("./cashier").then((m) => m.default),
    ),
    // [EModalType.PAST_RAFFLE_WINNERS]: dynamic(() =>
    //   import("./past-raffle-winners").then((m) => m.default),
    // ),
    [EModalType.REDEEM_AFFILIATE]: dynamic(() =>
      import("./redeem-code").then((m) => m.default),
    ),
    [EModalType.RULES_MODAL]: dynamic(() =>
      import("./rules-card-modal").then((m) => m.default),
    ),
    [EModalType.VERIFY_TWO_FACTOR]: dynamic(() =>
      import("./verify-two-factor").then((m) => m.default),
    ),
    [EModalType.CREATE_AFFILIATE_BRANDING]: dynamic(() =>
      import("./create-affiliate-branding").then((m) => m.default),
    ),
    [EModalType.BET_RESULT]: dynamic(() =>
      import("./bet-result").then((m) => m.default),
    ),
    [EModalType.CASE_SELECTOR]: dynamic(() =>
      import("./case-selector").then((m) => m.default),
    ),
    // [EModalType.LEADERBOARD_DETAILS]: dynamic(() =>
    //   import("./leaderboard-details").then((m) => m.default),
    // ),
    [EModalType.PASSWORD_RESET]: dynamic(() =>
      import("./password-reset").then((m) => m.default),
    ),
    [EModalType.CSGOLD_LINK]: dynamic(() =>
      import("./csgold-link").then((m) => m.default),
    ),
  };

export default function ModalsWrapper() {
  const [mounted, setMounted] = useState(false);
  // Get modal open state and data from store
  const { modals, datas, open } = useModalStore((state) => state);

  const searchParams = useSearchParams();

  useEffect(() => {
    const signature = searchParams.get("signature");
    const modal = searchParams.get("m")?.toUpperCase();

    if (signature) {
      open(EModalType.PASSWORD_RESET, { signature });
    }

    if (modal && modal in EModalType) {
      open(modal as EModalType);
    }

    if (signature || modal) {
      const params = new URLSearchParams(searchParams);
      params.delete("m");
      params.delete("signature");

      const newUrl = `${window.location.pathname}${params.toString() ? `?${params}` : ""}${window.location.hash}`;
      window.history.replaceState({}, "", newUrl);
    }
  }, [searchParams, open]);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {Object.entries(modals)
        .filter(([_, isOpen]) => isOpen)
        .map(([type, _], idx) => {
          const modalType = type as EModalType;
          const ModalComponent = modalRegistry[modalType];
          if (!ModalComponent) return null;
          const props = datas[modalType] || {};
          return (
            <Suspense fallback={null} key={modalType + idx}>
              <ModalComponent {...props} />
            </Suspense>
          );
        })}
    </AnimatePresence>,
    document.body,
  );
}
