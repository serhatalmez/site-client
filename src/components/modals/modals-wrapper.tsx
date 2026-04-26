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
    [EModalType.SSO_MODAL]: dynamic(() =>
      import("@/components/modals/sso-modal").then((m) => m.default),
    ),
    [EModalType.CASHIER]: dynamic(() =>
      import("./cashier").then((m) => m.default),
    ),
    [EModalType.PASSWORD_RESET]: dynamic(() =>
      import("./password-reset").then((m) => m.default),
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
