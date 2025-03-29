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
import { useNotificationContext } from "@/contexts/NotificationContext/NotificationContext";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { markAsRead } from "@/features/notification/domain";
import { SITE_QUERY_KEYS } from "@/features/site/constants";
import { getServerInfo } from "@/features/site/domain";
import { USER_QUERY_KEYS } from "@/features/user/constants";
import { getMe } from "@/features/user/domain";
import { useModal } from "@/hooks/useModal";
import { useSocketListeners } from "@/hooks/useSocketListeners";
import { ButtonContexts, ButtonTypes } from "@/types/google";
import { commafy } from "@/utils/commafy";
import { trackButtonClick } from "@/utils/google";

import { LogoArea } from "./app-siderbar-logo-area";
import LogoAreaMobile from "./logo-mobile";
import { Cashier } from "./modals/cashier";
import { Crypto } from "./modals/crypto";
import { NotificationCenter } from "./notification-center";
const Header = () => {
  useSocketListeners();
  const router = useRouter();
  const { setTabVisible, notifications, setNotifications } =
    useNotificationContext();

  const kycModal = useModal(EModalType.KYC_INFO);
  const cashierModal = useModal(EModalType.CASHIER);
  const ssoModal = useModal(EModalType.SSO_MODAL);

  const { me, isTablet, tabsState, setTabsState } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      isTablet: state.isTablet,
      isMobile: state.isMobile,
      tabsState: state.tabsState,
      setTabsState: state.setTabsState,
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
    const handleResize = () => {
      if (window.innerWidth < 1280) {
        useAppStore.setState({ isTablet: true });
      } else {
        useAppStore.setState({ isTablet: false });
      }
      if (window.innerWidth < 768) {
        useAppStore.setState({ isMobile: true });
      } else {
        useAppStore.setState({ isMobile: false });
      }

      // if (window.innerWidth < 768) {
      //   useAppStore.setState({ isTablet: true });
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
        houseEdge: response.data.houseEdge,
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

  // const navigateTo = (url: string, newTab = true) => {
  //   if (newTab) {
  //     window.open(url, "_blank");
  //   } else {
  //     window.open(url, "_self")?.focus();
  //   }
  // };

  const readCount = notifications.filter((n) => !n.isRead).length;

  return (
    <>
      <header className="main-padding flex h-[59px] w-full">
        {/* Moblie Header */}

        <div
          className={
            "relative flex w-full items-center justify-between xl:hidden"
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
            <LogoAreaMobile />
          </div>

          {me && (
            <div className="align-center absolute left-1/2 flex -translate-x-1/2 scale-90 justify-center gap-3 whitespace-nowrap rounded-sm p-2">
              <Button
                className={twMerge(
                  me.wallet?.balance > 1000000 ? "text-xs" : "text-sm",
                )}
                onClick={() => {
                  trackButtonClick({
                    button_type: ButtonTypes.DEPOSIT,
                    button_context: ButtonContexts.HEADER,
                    isKYCNeeded: me.role === "UNVERIFIED_USER",
                  });

                  if (me.role === "UNVERIFIED_USER") {
                    kycModal.openModal();
                  } else {
                    cashierModal.openModal({
                      type: "DEPOSIT",
                    });
                  }
                }}
                size="sm"
                variant="secondary"
              >
                <div className="flex items-center gap-2">
                  <Icons.Coin className="-mr-0.5 !size-3.5" />

                  <span className="text-white">
                    {commafy(me.wallet?.balance)}
                  </span>
                </div>

                <div className="flex size-5 items-center justify-center rounded bg-deposit-green text-black">
                  <PlusIcon />
                </div>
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
            {!me && (
              <Button
                variant="default"
                className="px-4"
                size="sm"
                onClick={() =>
                  // navigateTo(
                  //   `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/steam`,
                  //   false,
                  // )
                  ssoModal.openModal()
                }
              >
                Sign In
              </Button>
            )}
          </div>
        </div>

        <div className="hidden size-full flex-col items-center justify-between xl:flex">
          <div className="flex size-full items-center justify-between">
            <LogoArea />

            {me && (
              <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3">
                <Button
                  className={twMerge(
                    me.wallet?.balance > 1000000 ? "text-xs" : "text-sm",
                  )}
                  onClick={() => {
                    if (me.role === "UNVERIFIED_USER") {
                      kycModal.openModal();
                    } else {
                      cashierModal.openModal({
                        type: "DEPOSIT",
                      });
                    }
                  }}
                  variant="secondary"
                  size="sm"
                >
                  <div className="flex items-center gap-2">
                    <Icons.Coin className="-mr-0.5 !size-3.5" />
                    <span className="text-white">
                      {commafy(me.wallet?.balance)}
                    </span>
                  </div>

                  <div className="flex size-5 items-center justify-center rounded bg-deposit-green text-black">
                    <PlusIcon />
                  </div>
                </Button>
              </div>
            )}

            <div className="flex items-center gap-2.5 rounded-md">
              {me ? (
                <>
                  <div className="relative z-[100]">
                    <Button
                      variant="secondary"
                      size="sm-icon"
                      className="relative"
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
                      <div className="absolute -right-1 -top-1 flex size-[1.2rem] items-center justify-center rounded bg-gold-main text-xs text-black">
                        {readCount > 0
                          ? readCount > 99
                            ? "99+"
                            : readCount
                          : ""}
                      </div>
                    )}
                    {!isTablet && <NotificationCenter />}
                  </div>
                  <div className="flex w-full items-center justify-between">
                    <Button
                      variant={"ghost"}
                      size="sm-icon"
                      onClick={() => {
                        router.push("/profile");
                      }}
                      className="border border-gold-main"
                    >
                      <Image
                        src={me?.avatar}
                        alt="avatar"
                        width={48}
                        height={48}
                        className="size-8"
                      />
                    </Button>
                  </div>
                </>
              ) : (
                <Button
                  variant="default"
                  className="px-4"
                  size="sm"
                  onClick={() =>
                    // navigateTo(
                    //   `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/steam`,
                    //   false,
                    // )
                    ssoModal.openModal()
                  }
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>
      {isTablet && <NotificationCenter />}
      <Cashier />
      <Crypto />
    </>
  );
};

export { Header };
