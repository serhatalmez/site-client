"use client";

import { useQuery } from "@tanstack/react-query";
import { MessageSquareIcon, PlusIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { useNotificationContext } from "@/contexts/NotificationContext/NotificationContext";
import { useAppStore } from "@/features/app/store";
import { markAsRead } from "@/features/notification/domain";
import { SITE_QUERY_KEYS } from "@/features/site/constants";
import { getServerInfo } from "@/features/site/domain";
import { USER_QUERY_KEYS } from "@/features/user/constants";
import { getMe } from "@/features/user/domain";
import { commafy } from "@/utils/commafy";

import { LogoArea } from "./app-siderbar-logo-area";
import { Box } from "./box";
import { Cashier } from "./modals/cashier";
import { Crypto } from "./modals/crypto";
import { NotificationCenter } from "./notification-center";

const Header = () => {
  const { setTabVisible, notifications, setNotifications } =
    useNotificationContext();

  const { toggleModal } = useModalContext();

  const {
    me,
    isMobile,
    tabsState,
    setTabsState,
    setMe,
    setIsSiteLoading,
    setServerTime,
  } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      isMobile: state.isMobile,
      tabsState: state.tabsState,
      setTabsState: state.setTabsState,
      setMe: state.setMe,
      setIsSiteLoading: state.setIsSiteLoading,
      setServerTime: state.setServerTime,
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

  // Set isMobile to true if the window width is less than 1024px
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        useAppStore.setState({ isMobile: true });
      } else {
        useAppStore.setState({ isMobile: false });
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    setIsSiteLoading(getMeQuery.isPending);
  }, [getMeQuery.isPending, setIsSiteLoading]);

  useEffect(() => {
    const startRequestTime = Date.now();

    const response = getServerInfoQuery.data;

    if (response) {
      const serverEpochTime = response.data.serverTime;

      const endRequestTime = Date.now();

      const roundTripLatency = (endRequestTime - startRequestTime) / 2;

      const timeDifference = serverEpochTime - Date.now() + roundTripLatency;

      setServerTime({
        serverTime: Date.now() + timeDifference,
        lastServerTimeRequest: Date.now(),
      });
    }
  }, [getServerInfoQuery.data, setServerTime]);

  useEffect(() => {
    if (getMeQuery.data) {
      setMe(getMeQuery.data.data);
    }
  }, [getMeQuery.data, setMe]);

  const navigateTo = (url: string, newTab = true) => {
    if (newTab) {
      window.open(url, "_blank");
    } else {
      window.open(url, "_self")?.focus();
    }
  };

  const readCount = notifications.filter((n) => !n.isRead).length;

  return (
    <>
      <header className="main-padding flex h-[60px] w-full">
        {/* Moblie Header */}
        <div
          className={
            "relative flex w-full items-center justify-between lg:hidden"
          }
        >
          <div className="flex items-center gap-2 [&_svg]:scale-75">
            <Button
              onClick={() => {
                setTabsState("sidebar", !tabsState.sidebar);
              }}
              variant="secondary"
              className="size-8"
            >
              <Icons.Sidebar />
            </Button>
          </div>
          {me && (
            <div className="align-center absolute left-1/2 flex -translate-x-1/2 scale-90 justify-center gap-0 whitespace-nowrap rounded-sm p-2 font-bold">
              <Button
                className={twMerge(
                  me.wallet?.balance > 1000000 ? "text-xs" : "text-sm",
                )}
                onClick={() => {
                  if (me.role === "UNVERIFIED_USER") {
                    toggleModal(EModalType.KYC_INFO, "open");
                  } else {
                    toggleModal(EModalType.CASHIER, "open", {
                      type: "DEPOSIT",
                    });
                  }
                }}
                variant="secondary"
              >
                <Icons.Coin />
                <span className="text-primary">
                  {commafy(me.wallet?.balance)}
                </span>
                <PlusIcon className="text-primary" />
              </Button>
            </div>
          )}
          {/* Chat Button */}
          <div className="[&_svg]:scale-80 flex items-center gap-2">
            {me && (
              <Button
                variant="secondary"
                className="size-8"
                onClick={async () => {
                  setTabVisible((prev) => !prev);

                  const { success } = await markAsRead();

                  if (success) {
                    setNotifications((prevNotifications) => {
                      return prevNotifications.map((n) => ({
                        ...n,
                        isRead: true,
                      }));
                    });
                  }
                }}
              >
                <div className="relative">
                  <Icons.Bell />
                </div>
              </Button>
            )}
            <Button
              onClick={() => {
                setTabsState("chat", !tabsState.chat);
              }}
              variant="secondary"
              className="size-8"
            >
              <MessageSquareIcon />
            </Button>
            {me ? (
              <Link
                className="relative flex cursor-pointer items-center justify-center overflow-hidden rounded-md border border-primary bg-gradient-to-b from-primary/5 to-primary p-px"
                href="/profile"
              >
                <Image
                  src={me.avatar}
                  width={36}
                  height={36}
                  alt="User Avatar"
                  className="size-8 rounded-md"
                />
              </Link>
            ) : (
              <Button
                variant="default"
                shadows="gold"
                className="px-4"
                onClick={() =>
                  navigateTo(
                    `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/steam`,
                    false,
                  )
                }
              >
                Sign In
              </Button>
            )}
          </div>
        </div>

        <div className="hidden size-full flex-col items-center justify-between lg:flex">
          <div className="flex size-full items-center justify-between">
            <LogoArea />
            {me && (
              <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2">
                <Box className="flex items-center rounded-lg border border-gray-b bg-dark-secondary p-1 pl-3">
                  <Icons.Coin />
                  <span className="ml-1.5 mr-3 text-[16px] font-semibold text-gold-main">
                    {commafy(me.wallet?.balance)}
                  </span>
                  <Button
                    size="sm"
                    variant="deposit"
                    shadows="deposit"
                    onClick={() => {
                      if (me.role === "UNVERIFIED_USER") {
                        toggleModal(EModalType.KYC_INFO, "open");
                      } else {
                        toggleModal(EModalType.CASHIER, "open", {
                          type: "DEPOSIT",
                        });
                      }
                    }}
                  >
                    <div className="flex items-center gap-1">
                      <Icons.Deposit />
                      Deposit
                    </div>
                  </Button>
                </Box>
                <Button
                  className="px-4"
                  variant="secondary"
                  onClick={() => {
                    if (me.role === "UNVERIFIED_USER") {
                      toggleModal(EModalType.KYC_INFO, "open");
                    } else {
                      toggleModal(EModalType.CASHIER, "open", {
                        type: "WITHDRAW",
                      });
                    }
                  }}
                >
                  <div className="flex items-center gap-1">
                    <Icons.Withdraw className="size-24" />
                    Withdraw
                  </div>
                </Button>
              </div>
            )}

            <div className="flex items-center gap-2.5 rounded-md">
              {me ? (
                <>
                  <div className="relative">
                    <Button
                      variant="secondary"
                      className="relative px-3"
                      onClick={async () => {
                        setTabVisible((prev) => !prev);

                        const { success } = await markAsRead();

                        if (success) {
                          setNotifications((prevNotifications) => {
                            return prevNotifications.map((n) => ({
                              ...n,
                              isRead: true,
                            }));
                          });
                        }
                      }}
                    >
                      <div className="relative">
                        <Icons.Bell />
                      </div>
                    </Button>
                    {readCount > 0 && (
                      <div className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-md border border-gold-main bg-gray-secondary p-1 text-xs font-bold text-gold-main">
                        {readCount > 0
                          ? readCount > 99
                            ? "99+"
                            : readCount
                          : ""}
                      </div>
                    )}
                    {!isMobile && <NotificationCenter />}
                  </div>
                  <div className="flex w-full items-center justify-between">
                    <Link
                      className="relative flex cursor-pointer items-center justify-center overflow-hidden rounded-md border border-primary bg-gradient-to-b from-primary/5 to-primary p-px"
                      href="/profile"
                    >
                      <Image
                        src={me.avatar}
                        width={40}
                        height={40}
                        alt="User Avatar"
                        className="rounded-md"
                      />
                    </Link>
                  </div>
                </>
              ) : (
                <Button
                  variant="default"
                  shadows="gold"
                  className="px-4"
                  onClick={() =>
                    navigateTo(
                      `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/steam`,
                      false,
                    )
                  }
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>
      {isMobile && <NotificationCenter />}
      <Cashier />
      <Crypto />
    </>
  );
};

export { Header };
