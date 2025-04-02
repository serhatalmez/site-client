"use client";

import { useQuery } from "@tanstack/react-query";
import { PlusIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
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
import { KYC } from "../modals/kyc";
import HeaderLogo from "./header-logo";
import NotificationsContainer from "./notification-container";
import { Crypto } from "../modals/crypto";
// import { WalletContextProvider } from "@/contexts/WalletContext/WalletContext";
const Header = () => {
  useSocketListeners();
  const router = useRouter();

  const kycModal = useModal(EModalType.KYC_INFO);
  const cashierModal = useModal(EModalType.CASHIER);
  const loginModal = useModal(EModalType.SSO_MODAL);
  // const { openModal } = useModalStore(useShallow((state) => ({ openModal: state.openModal })));

  const [isCashierModalOpen, setIsCashierModalOpen] = useState(false);
  const [isKYCModalOpen, setIsKYCModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const [data, setData] = useState({
    type: "",
  });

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

  const navigateTo = (url: string, newTab = true) => {
    if (newTab) {
      window.open(url, "_blank");
    } else {
      window.open(url, "_self")?.focus();
    }
  };

  function handleDepositPress() {
    trackButtonClick({
      button_type: ButtonTypes.DEPOSIT,
      button_context: ButtonContexts.HEADER,
      isKYCNeeded: me && me.role === "UNVERIFIED_USER" ? true : false,
    });

    if (me && me.role === "UNVERIFIED_USER") {
      kycModal.openModal();
      // setIsKYCModalOpen(true);

      // setIsAuthModalOpen(false);
      // setIsCashierModalOpen(false);
    } else {
      // setIsCashierModalOpen(true);
      // setData({
      //   type: "DEPOSIT",
      // });
      cashierModal.openModal({
        type: "DEPOSIT",
      });

      // setIsAuthModalOpen(false);
      // setIsKYCModalOpen(false);
    }
  }

  function handleSignInClick() {
    if (me) return;
    loginModal.openModal();

    setIsAuthModalOpen(!isAuthModalOpen);

    // navigateTo(
    //   `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/steam`,
    //   false,
    // )
  }
  const handleSidebarChange = () => {
    const state = !tabsState.sidebar;
    setTabsState("sidebar", state);
  };

  return (
    // <WalletContextProvider>
    <div className="sticky top-0  mb-0 flex justify-center  bg-dark-main">
      {/* <AuthModal isOpen={isAuthModalOpen} setIsOpen={setIsAuthModalOpen} /> */}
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

        {/* Left Content */}
        {/* <Button
          variant="ghost"
          size="sm-icon"
          onClick={() => handleSidebarChange()}
          className="absolute left-[12px] block xl:hidden z-[99]  cursor-pointer items-center justify-center"
        >
          <Icons.Sidebar />
        </Button> */}

        <HeaderLogo />

        {/* Centered Content */}
        <div className="absolute left-1/2 -translate-x-1/2">
          {me && (
            <Button
              className={twMerge("text-xs")}
              onClick={handleDepositPress}
              variant="secondary"
              size="sm"
            >
              <div className="flex w-[100px] items-center gap-2">
                <Icons.Coin className="-mr-0.5 !size-4" />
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
                className="relative border border-gold-main"
              >
                <Image
                  src={me.avatar}
                  alt="avatar"
                  width={48}
                  height={48}
                  className="size-8"
                />
              </Button>

              {/* <Button
                onClick={() => {
                  setTabsState("chat", !tabsState.chat);
                }}
                variant="secondary"
                className="size-8"
              >
                <MessageSquareIcon />
              </Button> */}
              {/* <Button
                variant={"secondary"}
                size="sm-icon"
                // onClick={() => { console.log("collapse chat pressed in non-collapsed state (RIGHT SIDEBAR)"); setIsChatOpen(!isChatOpen) }}
                className="z-[10000] block cursor-pointer sm:hidden"
              >
                <MessageSquareIcon size={48} />
              </Button> */}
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
    </div>
    // </WalletContextProvider>
  );
};

export { Header };
