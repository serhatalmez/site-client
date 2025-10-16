"use client";

import Script from "next/script";
import { useEffect, useMemo, useRef } from "react";
import root from "react-shadow";
import { useShallow } from "zustand/react/shallow";

import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { getToken } from "@/features/match-betting/domain";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { getServerLocale } from "@/utils/locale";

export default function MatchBettingCatchAll() {
  const btRef = useRef<{ kill?: () => void } | null>(null);
  const isInitializedRef = useRef(false);
  const shadowContainerRef = useRef(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const loginModal = useModal(EModalType.SSO_MODAL);

  const { isMobile } = useDeviceSize();

  const { sidebarStates } = useAppStore(
    useShallow((state) => ({
      sidebarStates: state.sidebarStates,
    })),
  );

  const chatOpen = useMemo(() => {
    return sidebarStates?.chat;
  }, [sidebarStates]);
  const cashierModal = useModal(EModalType.CASHIER);

  // Ensure betby runs without being constrained by app-level overflow wrappers
  useEffect(() => {
    const elements = [
      { element: document.body, classesToRemove: ["overflow-hidden"] },
      {
        element: document.querySelector("main"),
        classesToRemove: ["h-screen", "overflow-hidden"],
      },
      {
        element: document.querySelector('[data-page-wrapper="true"]'),
        classesToRemove: ["overflow-y-auto", "overflow-x-hidden"],
      },
    ];

    // Store original classes and remove specified classes
    const cleanupFunctions = elements
      .map(({ element, classesToRemove }) => {
        if (!element || !(element instanceof HTMLElement)) return null;

        const originalClasses = [...element.classList];
        element.classList.remove(...classesToRemove);

        // Return cleanup function
        return () => {
          element.className = originalClasses.join(" ");
        };
      })
      .filter(Boolean);

    return () => {
      cleanupFunctions.forEach((cleanup) => cleanup?.());
    };
  }, []);

  const init = async () => {
    if (isInitializedRef.current) return;

    const res = await getToken(await getServerLocale());
    const data = res?.data;
    const mountNode = mountRef.current;
    if (!data || !mountNode || !(window as Window).BTRenderer) return;

    const betSlipOffsetBottom = isMobile
      ? document.getElementById("mobile-navbar")?.offsetHeight || 64
      : 0;

    const options = {
      brand_id: data.brand_id,
      token: data.token,
      onTokenExpired: async () => {
        const newTokenRes = await getToken("en");
        return newTokenRes?.data?.token || data.token;
      },
      themeName: "csgold-tile",
      lang: "en-x-sweepstk",
      target: mountNode,
      betSlipOffsetTop: 60,
      betSlipOffsetRight: chatOpen ? 320 : 0,
      betSlipOffsetBottom,
      betslipZIndex: 10,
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

  useEffect(() => {
    const bt = window?.bt;
    if (!bt?.updateOptions) return;

    const target = chatOpen ? 320 : 0;
    const current = bt.__currentOffset ?? (chatOpen ? 0 : 320);
    if (target === current) return;

    if (bt.__animation) cancelAnimationFrame(bt.__animation);

    const startTime = performance.now();
    const duration = 300;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easedProgress =
        progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      const offset = current + (target - current) * easedProgress;

      bt.updateOptions({ betSlipOffsetRight: offset });
      bt.__currentOffset = offset;

      if (progress < 1) {
        bt.__animation = requestAnimationFrame(animate);
      } else {
        if (offset !== target) {
          bt.updateOptions({ betSlipOffsetRight: target });
          bt.__currentOffset = target;
        }
        bt.__animation = null;
      }
    };

    requestAnimationFrame(animate);
  }, [chatOpen]);

  return (
    <div className={`w-full ${isMobile ? "" : "main-padding"}`}>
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
