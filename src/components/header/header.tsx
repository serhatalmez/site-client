"use client";

import { useQuery } from "@tanstack/react-query";
import { MessageSquareIcon, PlusIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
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
import { useSocketListeners } from "@/hooks/useSocketListeners";
import { ButtonContexts, ButtonTypes } from "@/types/google";
import { commafy } from "@/utils/commafy";
import { trackButtonClick } from "@/utils/google";

import HeaderLogo from "./header-logo";
import NotificationsContainer from "./notification-container";
const Header = () => {
  useSocketListeners();
  const router = useRouter();

  const kycModal = useModal(EModalType.KYC_INFO);
  const cashierModal = useModal(EModalType.CASHIER);
  const loginModal = useModal(EModalType.SSO_MODAL);

  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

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
      try {
        const getMe = getMeQuery.data.data;
        const getMeUID = getMeQuery.data.data.id;
        useAppStore.setState({ me: getMe });

        window.gtag("config", {
          user_id: getMeUID,
        });
      } catch (error) {}
    }
  }, [getMeQuery]);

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
    } else {
      cashierModal.openModal({
        type: "DEPOSIT",
      });
    }
  }

  function handleSignInClick() {
    if (me) return;
    loginModal.openModal();
  }
  const handleNavbarChange = () => {
    window.toggleAppNavbarState?.();
  };

  const handleChatBarChange = () => {
    window.toggleAppChatState?.();
  };

  return (
    <div className="relative top-0 mb-0  flex w-full justify-center  bg-dark-main">
      <div className="main-padding flex h-[59px] w-full flex-row items-center justify-between">
        {/* Left Content */}
        <div className="flex items-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleNavbarChange}
            className="relative left-0 ml-[-11px] cursor-pointer transition xl:fixed xl:ml-2 "
          >
            <Icons.Sidebar />
          </Button>

          <HeaderLogo />
        </div>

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
        <div className="flow-row flex gap-2">
          {me ? (
            <>
              <NotificationsContainer />
              <Image
                src={me.avatar}
                alt="avatar"
                width={48}
                height={48}
                onClick={() => {
                  router.push("/profile");
                }}
                unoptimized
                className={`relative size-8 cursor-pointer rounded 
                border border-gold-main object-cover opacity-0 xl:pointer-events-none 
                xl:size-9 xl:opacity-100`}
              />

              <Button
                onClick={handleChatBarChange}
                variant="secondary"
                className="fixed right-[20px] z-[200] size-8 cursor-pointer items-center justify-center xl:size-9"
              >
                <MessageSquareIcon />
              </Button>
            </>
          ) : (
            <>
              <Button
                onClick={handleChatBarChange}
                variant="secondary"
                className="right-[20px] z-[200] size-8 cursor-pointer items-center justify-center xl:fixed xl:size-9"
              >
                <MessageSquareIcon />
              </Button>

              <Button
                variant="default"
                className="px-4"
                size="sm"
                onClick={handleSignInClick}
              >
                Sign In
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
    // </WalletContextProvider>
  );
};

export { Header };
