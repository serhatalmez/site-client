"use client";

import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { logout } from "@/features/auth/domain";
import { EModalType } from "@/features/modal/types";
import { SITE_QUERY_KEYS } from "@/features/site/constants";
import { getServerInfo } from "@/features/site/domain";
import { USER_QUERY_KEYS } from "@/features/user/constants";
import { getMe } from "@/features/user/domain";
import { useModal } from "@/hooks/useModal";
import { useSocketListeners } from "@/hooks/useSocketListeners";
import Chat from "@/icons/chat.svg";
import Coin from "@/icons/coin.svg";
import Logout from "@/icons/logout.svg";
import Plus from "@/icons/plus.svg";
import SidebarIcon from "@/icons/sidebar.svg";
import Support from "@/icons/support.svg";
import { cn } from "@/lib/utils";
import { ButtonContexts, ButtonTypes } from "@/types/google";
import { commafy } from "@/utils/commafy";
import { trackButtonClick, trackDeposit } from "@/utils/google";
import { settings } from "@/utils/settings";
import { Trans } from "@lingui/react/macro";
import { sendGTMEvent } from "@next/third-parties/google";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Crisp } from "crisp-sdk-web";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import AnimatedNumber from "../animated-number";
import { CoinDisplayer } from "../coin-displayer";
import DisplayUser from "../display-user";
import { GlowEffect } from "../glow-effect";
import { ConfigurableSnow } from "../snow-assets";
import HeaderLogo from "./header-logo";
import NotificationsContainer from "./notification-container";

const Header = () => {
  const balanceUpdateRef = useRef<HTMLDivElement | null>(null);

  useSocketListeners();
  const router = useRouter();
  const currentTheme = settings.themeName;
  const cashierModal = useModal(EModalType.CASHIER);
  const loginModal = useModal(EModalType.SSO_MODAL);
  const twoFactorVerifyModal = useModal(EModalType.VERIFY_TWO_FACTOR);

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
    const response = getServerInfoQuery.data;

    if (response && response.data) {
      useAppStore.setState({
        serverInfo: response.data,
        region: response.data.region,
        onlines: {
          chat: response.data.onlineCount,
        },
      });

      response.data.depositNotifications.forEach((notification) => {
        trackDeposit(notification);
      });
    }
  }, [getServerInfoQuery.data]);

  const logoutMutation = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      useAppStore.setState({ me: null });
      router.refresh();
    },
  });

  useEffect(() => {
    if (getMeQuery.data) {
      const me = getMeQuery.data.data;

      if (me?.ask2FA) {
        twoFactorVerifyModal.openModal();
      }

      useAppStore.setState({ me });

      sendGTMEvent({
        event: "user_initialized",
        user: me,
      });
    }
  }, [getMeQuery.data]);

  function handleDepositPress() {
    trackButtonClick({
      button_type: ButtonTypes.DEPOSIT,
      button_context: ButtonContexts.HEADER,
      isKYCNeeded: false,
    });

    cashierModal.openModal({
      type: "DEPOSIT",
    });
  }

  function handleWithdrawPress() {
    trackButtonClick({
      button_type: ButtonTypes.WITHDRAW,
      button_context: ButtonContexts.HEADER,
      isKYCNeeded: false,
    });

    cashierModal.openModal({
      type: "WITHDRAW",
    });
  }

  function handleSignInClick(register: boolean = false) {
    if (me) return;
    loginModal.openModal({
      mode: register ? "register" : "login",
    });
  }

  const handleChatBarChange = () => {
    useAppStore.setState((state) => ({
      sidebarStates: {
        ...state.sidebarStates,
        chat: !state.sidebarStates.chat,
      },
    }));
  };

  function toggleBalanceUpdate(difference: string | null) {
    const el = balanceUpdateRef.current;

    if (!el || difference === null) return;

    // Set the text content to the difference
    el.querySelector("span")!.textContent = `+ ${difference.replace("-", "")}`;

    el.classList.remove("animate-balance-update");
    void el.offsetWidth; // Trigger reflow to restart the animation
    el.classList.add("animate-balance-update");
  }

  const [userBalance, setUserBalance] = useState<number | null>(null);
  const lastBalanceRef = useRef<number | null>(null);
  const [showBalanceGlow, setShowBalanceGlow] = useState(false);
  const glowTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (
      !me?.wallet ||
      me.wallet.balance === undefined ||
      me.wallet.balance === null
    )
      return;

    const currentBalance = me.wallet.balance;
    const previousBalance = lastBalanceRef.current;

    if (
      previousBalance !== null &&
      userBalance !== null &&
      currentBalance !== previousBalance
    ) {
      const diff = currentBalance - userBalance;

      if (diff > 0) {
        toggleBalanceUpdate(diff.toFixed(2));

        // Trigger glow effect
        setShowBalanceGlow(true);

        // Clear existing timeout if any
        if (glowTimeoutRef.current) {
          clearTimeout(glowTimeoutRef.current);
        }

        // Hide glow after animation completes
        glowTimeoutRef.current = setTimeout(() => {
          setShowBalanceGlow(false);
        }, 2000);
      }
    }

    lastBalanceRef.current = currentBalance;
    setUserBalance(currentBalance);
  }, [me]);

  useEffect(() => {
    return () => {
      if (glowTimeoutRef.current) {
        clearTimeout(glowTimeoutRef.current);
      }
    };
  }, []);

  const handleContactSupport = () => {
    const isCrispOpen = useAppStore.getState().supportOpen;

    useAppStore.setState((state) => ({
      ...state,
      supportOpen: !isCrispOpen,
    }));

    if (isCrispOpen) {
      Crisp.chat.hide();
    } else {
      Crisp.chat.show();
      Crisp.chat.open();
    }
  };

  return (
    <div className="sticky top-0 z-0 mb-0 flex h-[80px] max-h-[80px]! w-full justify-center border-b border-dark-1 bg-header-background bg-clip-padding will-change-transform">
      <div
        className={
          "main-padding flex h-[80px] w-full flex-row items-center justify-between"
        }
      >
        <div className="flex items-center gap-3">
          <Button
            variant="link"
            size="icon"
            className="flex size-10! max-lg:hidden lg:block xl:hidden"
            onClick={() =>
              useAppStore.setState((state) => ({
                sidebarStates: {
                  ...state.sidebarStates,
                  main: !state.sidebarStates.main,
                },
              }))
            }
          >
            <SidebarIcon className="size-5!" />
          </Button>
          <HeaderLogo />
        </div>

        {/* Centered Content */}
        <div className="absolute left-1/2 -translate-x-1/2">
          {me && (
            <div className="flex items-center gap-2">
              <div className="relative h-11 rounded-lg p-0.5">
                {showBalanceGlow && (
                  <GlowEffect
                    colors={["#00ff6a"]}
                    mode="balance"
                    blur="medium"
                    duration={1}
                    className="rounded-lg"
                  />
                )}
                <div className="relative z-10 flex size-full items-center rounded-md bg-dark-1 px-4">
                  <CoinDisplayer amount={userBalance ?? 0} animate />
                </div>
              </div>

              <Button
                variant="green"
                size="sm-icon"
                className=" flex md:hidden"
                onClick={handleDepositPress}
              >
                <Plus className="size-3!" />
              </Button>
              <Button
                variant="green"
                className="hidden px-4 md:flex "
                onClick={handleWithdrawPress}
              >
                <Trans id="header.button.withdraw">Withdraw</Trans>
              </Button>
            </div>
          )}
        </div>

        {/* Right Content */}
        <div className="flow-row flex gap-2">
          {me ? (
            <div className="flex flex-row items-center gap-2">
              <Button
                variant={"ghost"}
                onClick={handleContactSupport}
                size="md-icon"
                className="hover:text-green-5"
              >
                <Support className="size-4!" />
              </Button>
              <Button
                variant="ghost"
                className="flex items-center hover:text-red-500"
                onClick={() => logoutMutation.mutate()}
                loading={logoutMutation.isPending}
                size="md-icon"
              >
                <Logout />
              </Button>
              <NotificationsContainer />
              <div className="relative cursor-pointer transition-all duration-200 ease-in-out hover:brightness-110">
                <DisplayUser
                  user={me}
                  className="gap-2"
                  avatarRounded="full"
                  avatarSize={40}
                  avatarOnly
                  noLevel
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center">
              <Button
                variant={"ghost"}
                onClick={handleContactSupport}
                size="sm-icon"
              >
                <Support className="size-4!" />
              </Button>
              <Button
                variant="ghost"
                className="relative h-9 px-6"
                size="sm"
                onClick={() => handleSignInClick(true)}
              >
                <Trans id="header.button.register">Register</Trans>
              </Button>
              <Button
                variant="green"
                className="relative h-9 px-6"
                size="sm"
                onClick={() => handleSignInClick(false)}
              >
                <Trans id="header.button.startPlaying">Start Playing</Trans>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export { Header };

