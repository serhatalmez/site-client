"use client";

import Script from "next/script";
import { useEffect, useMemo, useRef, useState } from "react";
import root from "react-shadow";
import { useShallow } from "zustand/react/shallow";

import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { getToken } from "@/features/match-betting/domain";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import customTheme from "./theme.json";

export default function MatchBettingCatchAll() {
  const appStore = useAppStore();
  const btRef = useRef<{ kill?: () => void } | null>(null);
  const isInitializedRef = useRef(false);
  const shadowContainerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const loginModal = useModal(EModalType.SSO_MODAL);

  const { isMobile } = useDeviceSize();

  const { sidebarStates } = useAppStore(
    useShallow((state) => ({
      sidebarStates: state.sidebarStates,
    })),
  );

  const chatOpen = useMemo(() => {
    return sidebarStates?.chat && !isMobile;
  }, [sidebarStates, isMobile]);

  const cashierModal = useModal(EModalType.CASHIER);

  useEffect(() => {
    const originalFetch = window.fetch;

    window.fetch = async (...args) => {
      const [resource, config] = args;

      if (
        typeof resource === "string" &&
        resource.includes("csgold/theme.json")
      ) {
        console.log("Theme Intercepted! Serving custom colors.");

        return new Response(JSON.stringify(customTheme), {
          status: 200,
          statusText: "OK",
          headers: { "Content-Type": "application/json" },
        });
      }

      return originalFetch(resource, config);
    };

    return () => {
      window.fetch = originalFetch;
    };
  }, []);

  const init = async () => {
    if (isInitializedRef.current) return;
    isInitializedRef.current = true;

    const res = await getToken();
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
        const newTokenRes = await getToken();
        return newTokenRes?.data?.token || data.token;
      },
      themeName: "csgold",
      lang: "en-x-sweepstk",
      target: mountNode,
      betSlipOffsetTop: 60,
      betSlipOffsetRight: chatOpen ? 320 : 0,
      betSlipOffsetBottom,
      stickyTop: 61,
      betslipZIndex: 99999,
      onLogin: () => {
        loginModal.openModal();
      },
      onRegister: () => {
        loginModal.openModal({ mode: "register" });
      },
      onSessionRefresh: () => {
        btRef.current?.kill?.();
        void init();
      },
      onRecharge: () => {
        cashierModal.openModal({
          type: "DEPOSIT",
        });
      },
    } as const;

    btRef.current = new (window as Window).BTRenderer().initialize(options);
    (window as Window).bt = btRef.current;
  };

  useEffect(() => {
    // Important: when a tab is duplicated/restored, some browsers can clone/restore JS state.
    // Reset init state on mount so the new tab always fetches a fresh token.
    isInitializedRef.current = false;

    const initializeOnce = () => {
      if ((window as Window).BTRenderer && !isInitializedRef.current) {
        void init();
      }
    };

    initializeOnce();

    const onPageShow = (event: PageTransitionEvent) => {
      // If the page was restored from BFCache, re-init to ensure token refresh + renderer sync.
      if (event.persisted) {
        isInitializedRef.current = false;
        try {
          btRef.current?.kill?.();
        } catch {}
        btRef.current = null;
        (window as Window).bt = null;
        initializeOnce();
      }
    };

    window.addEventListener("pageshow", onPageShow);

    return () => {
      window.removeEventListener("pageshow", onPageShow);
      isInitializedRef.current = false;
      shadowContainerRef.current = null;
      if (btRef.current?.kill) {
        try {
          btRef.current.kill();
        } catch {}
      }
      btRef.current = null;
      (window as Window).bt = null;
    };
  }, [isMobile]);

  useEffect(() => {
    const bt = window?.bt;
    if (!bt?.updateOptions) return;
    if (isMobile) return;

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

  if (typeof appStore.region !== "string" || appStore.region === "") {
    return null;
  }

  return (
    <div className="max-w-full w-full">
      <root.div ref={shadowContainerRef}>
        <div ref={mountRef} />
      </root.div>
      <Script
        src={
          appStore.region === "US"
            ? `https://sports.csgold.gg/sportsbook.min.js`
            : `https://csgold.sptpub.com/bt-renderer.min.js`
        }
        strategy="afterInteractive"
        onLoad={() => {
          if (!isInitializedRef.current) void init();
        }}
      />
    </div>
  );
}
