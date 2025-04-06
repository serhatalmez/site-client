"use client";

import { useQuery } from "@tanstack/react-query";
import { PlusIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { SITE_QUERY_KEYS } from "@/features/site/constants";
import { getServerInfo } from "@/features/site/domain";
import { USER_QUERY_KEYS } from "@/features/user/constants";
import { getMe } from "@/features/user/domain";
import { useModal } from "@/hooks/useModal";
// import { useModal } from "@/hooks/useModal";
import { useSocketListeners } from "@/hooks/useSocketListeners";
import { ButtonContexts, ButtonTypes } from "@/types/google";
import { commafy } from "@/utils/commafy";
import { trackButtonClick } from "@/utils/google";

import { Cashier } from "../modals/cashier";
import { Crypto } from "../modals/crypto";
import { KYC } from "../modals/kyc";
import HeaderLogo from "./header-logo";
import NotificationsContainer from "./notification-container";

const Header = () => {
  useSocketListeners();
  const router = useRouter();

  const kycModal = useModal(EModalType.KYC_INFO);
  const cashierModal = useModal(EModalType.CASHIER);
  const loginModal = useModal(EModalType.SSO_MODAL);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const { me, tabsState, setTabsState } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      tabsState: state.tabsState,
      setTabsState: state.setTabsState,
      isTablet: state.isTablet,
    })),
  );

  useEffect(() => {
    let lastWidth = window.innerWidth;

    const handleResize = () => {
      const currentWidth = window.innerWidth;

      if (Math.abs(currentWidth - lastWidth) >= 50) {
        lastWidth = currentWidth;

        useAppStore.setState({
          isTablet: currentWidth < 1280,
          isMobile: currentWidth < 768,
        });
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getMeQuery = useQuery({
    queryKey: [USER_QUERY_KEYS.GET_ME],
    queryFn: getMe,
  });

  const getServerInfoQuery = useQuery({
    queryKey: [SITE_QUERY_KEYS.GET_SERVER_INFO],
    queryFn: getServerInfo,
  });

  useEffect(() => {
    useAppStore.setState({ isSiteLoading: getMeQuery.isPending });
  }, [getMeQuery.isPending]);

  useEffect(() => {
    const startRequestTime = Date.now();

    const response = getServerInfoQuery.data;

    if (response) {
      const serverEpochTime = response.data.time.serverTime;

      const endRequestTime = Date.now();

      const roundTripLatency = (endRequestTime - startRequestTime) / 2;

      const timeDifference = serverEpochTime - Date.now() + roundTripLatency;

      useAppStore.setState({
        serverTime: {
          serverTime: Date.now() + timeDifference,
          lastServerTimeRequest: Date.now(),
        },
        serverInfo: response.data,
        onlines: {
          chat: response.data.onlines.chat,
        },
      });
    }
  }, [getServerInfoQuery.data]);

  useEffect(() => {
    if (getMeQuery.data) {
      useAppStore.setState({ me: getMeQuery.data.data });

      window.gtag("config", {
        user_id: getMeQuery.data.data.id,
      });
    }
  }, [getMeQuery.data]);

  function handleDepositPress() {
    trackButtonClick({
      button_type: ButtonTypes.DEPOSIT,
      button_context: ButtonContexts.HEADER,
      isKYCNeeded: me && me.role === "UNVERIFIED_USER" ? true : false,
    });

    if (me && me.role === "UNVERIFIED_USER") {
      kycModal.openModal();
    } else {
      cashierModal.openModal({
        type: "DEPOSIT",
      });
    }
  }

  function handleSignInClick() {
    if (me) return;
    loginModal.openModal();

    setIsAuthModalOpen(!isAuthModalOpen);
  }

  const handleSidebarChange = () => {
    const state = !tabsState.sidebar;
    setTabsState("sidebar", state);
  };

  return (
    <header className="sticky top-0 mb-0 flex w-full justify-center  bg-dark-main">
      <Cashier />
      <Crypto />
      <KYC />
      <div className="main-padding flex h-[59px] w-full items-center justify-start">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handleSidebarChange()}
          className="z-[10000] ml-[-4px] mr-[-11px] block cursor-pointer transition xl:hidden"
        >
          <Icons.Sidebar />
        </Button>

        <HeaderLogo />

        {/* Centered Content */}
        <div className="absolute left-1/2 -translate-x-1/2">
          {me && (
            <Button
              className="gap-3"
              onClick={handleDepositPress}
              variant="secondary"
              size="sm"
            >
              <div className="flex w-full items-center gap-2">
                <Icons.Coin className="!size-4" />
                <span className="text-[.9rem] text-white">
                  {commafy(me.wallet?.balance)}
                </span>
              </div>

              <div className="flex size-4 items-center justify-center rounded bg-deposit-green text-black">
                <PlusIcon />
              </div>
            </Button>
          )}
        </div>

        {/* Right Content */}
        <div className="ml-auto flex items-center gap-2">
          {me ? (
            <>
              <NotificationsContainer />
              <Button
                variant={"secondary"}
                size="sm-icon"
                onClick={() => {
                  router.push("/profile");
                }}
                className="relative"
              >
                <Image
                  src={me.avatar}
                  alt="avatar"
                  width={48}
                  height={48}
                  className="size-8"
                />
              </Button>
            </>
          ) : (
            <Button
              variant="default"
              className="px-4"
              size="sm"
              onClick={handleSignInClick}
            >
              Sign In
            </Button>
          )}
        </div>
      </div>
    </header>
    // </WalletContextProvider>
  );
};

export { Header };
