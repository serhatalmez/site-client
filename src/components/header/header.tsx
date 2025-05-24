"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { SITE_QUERY_KEYS } from "@/features/site/constants";
import { getServerInfo } from "@/features/site/domain";
import { USER_QUERY_KEYS } from "@/features/user/constants";
import { getMe } from "@/features/user/domain";
import { useModal } from "@/hooks/useModal";
import { useSocketListeners } from "@/hooks/useSocketListeners";
import Chat from "@/icons/chat.svg";
import Coin from "@/icons/coin.svg";
import Plus from "@/icons/plus.svg";
import SidebarIcon from "@/icons/sidebar.svg";
import { ButtonContexts, ButtonTypes } from "@/types/google";
import { commafy } from "@/utils/commafy";
import { trackButtonClick } from "@/utils/google";

import HeaderLogo from "./header-logo";
import NotificationsContainer from "./notification-container";

const Header = () => {
  useSocketListeners();
  const router = useRouter();

  const cashierModal = useModal(EModalType.CASHIER);
  const loginModal = useModal(EModalType.SSO_MODAL);

  // const kycModal = useModal(EModalType.KYC);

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
  }, [getMeQuery.data]);

  function handleDepositPress() {
    trackButtonClick({
      button_type: ButtonTypes.DEPOSIT,
      button_context: ButtonContexts.HEADER,
      isKYCNeeded: me && me.role === "UNVERIFIED_USER" ? true : false,
    });

    if (me && me.role === "UNVERIFIED_USER") {
      // kycModal.openModal();
    } else {
      cashierModal.openModal({
        type: "DEPOSIT",
      });
    }
  }

  function handleWithdrawPress() {
    trackButtonClick({
      button_type: ButtonTypes.WITHDRAW,
      button_context: ButtonContexts.HEADER,
      isKYCNeeded: me && me.role === "UNVERIFIED_USER" ? true : false,
    });

    cashierModal.openModal({
      type: "WITHDRAW",
    });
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
    <div className="bg-0 relative top-0  mb-0 flex w-full  justify-center">
      <div className="main-padding flex h-[59px] w-full flex-row items-center justify-between">
        {/* Left Content */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleNavbarChange}
            className="relative left-0 -ml-2 mr-[-4px] hidden cursor-pointer pl-3 transition lg:block xl:hidden"
          >
            <SidebarIcon />
          </Button>

          <HeaderLogo />
        </div>

        {/* Centered Content */}
        <div className="absolute left-1/2 -translate-x-1/2">
          {me && (
            <div className="flex items-center gap-2">
              <div className="flex h-10 items-center gap-2 rounded border border-dark-1 bg-dark-2 px-4 py-3">
                <Coin className="!size-4" />
                <span className="text-sm font-bold text-white">
                  {commafy(me?.wallet?.balance)}
                </span>
              </div>
              <Button
                variant="green"
                size="sm-icon"
                className="flex md:hidden"
                onClick={handleDepositPress}
              >
                <Plus className="!size-3" />
              </Button>
              <Button
                variant="green"
                className="hidden px-6 md:flex"
                size="sm"
                onClick={handleDepositPress}
              >
                Deposit
              </Button>
              <Button
                variant="ghost"
                className="hidden px-4 md:flex"
                size="sm"
                onClick={handleWithdrawPress}
              >
                Withdraw
              </Button>
            </div>
          )}
        </div>

        {/* Right Content */}
        <div className="flow-row flex gap-2">
          {me ? (
            <div className="flex flex-row items-center gap-2">
              <NotificationsContainer />
              <Button
                onClick={handleChatBarChange}
                variant="ghost"
                className="size-8 cursor-pointer items-center justify-center max-lg:fixed max-lg:right-4 xl:size-9"
              >
                <Chat />
              </Button>
              <div
                onClick={() => {
                  router.push("/profile");
                }}
                className="relative cursor-pointer transition-all duration-200 ease-in-out hover:brightness-110"
              >
                <Image
                  src={me.avatar}
                  alt="avatar"
                  width={48}
                  height={48}
                  className="size-8 rounded max-lg:opacity-0 xl:size-9"
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center">
              <Button
                onClick={handleChatBarChange}
                variant="ghost"
                className="relative right-0 mr-2 size-8 cursor-pointer items-center justify-center xl:size-9"
              >
                <Chat />
              </Button>

              <Button
                variant="default"
                className="relative px-3 xl:px-4"
                size="sm"
                onClick={handleSignInClick}
              >
                Sign In
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export { Header };
