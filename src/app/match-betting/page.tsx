"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import root from "react-shadow";

import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { getToken } from "@/features/matchbetting/domain";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { getServerLocale } from "@/utils/locale";

export default function MatchBettingCatchAll() {
  const btRef = useRef<{ kill?: () => void } | null>(null);
  const isInitializedRef = useRef(false);
  const shadowContainerRef = useRef(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const loginModal = useModal(EModalType.SSO_MODAL);
  const cashierModal = useModal(EModalType.CASHIER);
  const { isMobile, isTablet } = useDeviceSize();

  const init = async () => {
    if (isInitializedRef.current) return;

    const res = await getToken(await getServerLocale());
    const data = res?.data;
    const mountNode = mountRef.current;
    if (!data || !mountNode || !(window as Window).BTRenderer) return;

    const betSlipOffsetBottom = isMobile
      ? document.getElementById("mobile-navbar")?.offsetHeight || 64
      : 0;

    let initialBetSlipOffsetRight = 0;
    try {
      const savedChatOpen = sessionStorage.getItem("chatOpen");
      if (savedChatOpen && savedChatOpen === "true") {
        initialBetSlipOffsetRight = 280;
      }
    } catch {}

    const options = {
      brand_id: data.brand_id,
      token: data.token,
      onTokenExpired: async () => {
        const newTokenRes = await getToken(await getServerLocale());
        return newTokenRes?.data?.token || data.token;
      },
      themeName: "csgold-tile",
      lang: (await getServerLocale()) + "-x-sweepstk",
      target: mountNode,
      betSlipOffsetTop: 60,
      betSlipOffsetRight: initialBetSlipOffsetRight,
      betSlipOffsetBottom,
      betslipZIndex: 20,
      stickyTop: 60,
      onLogin: () => {
        loginModal.openModal();
      },
      onRegister: () => {
        loginModal.openModal();
      },
      onSessionRefresh: () => {
        btRef.current?.kill?.();
        void init();
      },
      OnRecharge: () => {
        cashierModal.openModal({
          type: "DEPOSIT",
        });
      },
    } as const;

    btRef.current = new (window as Window).BTRenderer().initialize(options);
    (window as Window).bt = btRef.current;
    isInitializedRef.current = true;
  };

  useEffect(() => {
    const initializeOnce = () => {
      if ((window as Window).BTRenderer && !isInitializedRef.current) {
        void init();
      }
    };

    initializeOnce();

    return () => {
      isInitializedRef.current = false;
      if (btRef.current?.kill) {
        try {
          btRef.current.kill();
        } catch {}
      }
      btRef.current = null;
      (window as Window).bt = null;
    };
  }, []);

  return (
    <div className={`${isMobile ? "" : "main-padding -my-8"} w-full`}>
      <root.div ref={shadowContainerRef}>
        <div ref={mountRef} />
      </root.div>
      <Script
        src="https://csgold.sptpub.com/bt-renderer.min.js"
        strategy="afterInteractive"
        onLoad={() => {
          if (!isInitializedRef.current) void init();
        }}
      />
    </div>
  );
}
