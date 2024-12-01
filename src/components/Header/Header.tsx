"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useAppContext } from "@/contexts/AppContext/AppContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { useNotificationContext } from "@/contexts/NotificationContext/NotificationContext";
import { markAsRead } from "@/features/notification/domain";
import type { IGame } from "@/types/games";
import { commafy } from "@/utils/commafy";

import { LogoArea } from "../app-sidebar/LogoArea";
import { Box } from "../Box";

const Header = () => {
  const [showTopMenu, setShowTopMenu] = useState(false);
  const { me, isMobile } = useAppContext();
  const { setTabVisible, tabVisible, notifications, setNotifications } =
    useNotificationContext();
  const { toggleModal } = useModalContext();

  const router = useRouter();
  const pathname = usePathname();

  const toggleMenu = () => {
    setShowTopMenu(!showTopMenu);
  };

  const onSelectGame = (game: IGame) => {
    router.push(game.routes[0]);
  };

  const navigateTo = (url: string, newTab = true) => {
    if (newTab) {
      window.open(url, "_blank");
    } else {
      window.open(url, "_self")?.focus();
    }
  };

  const readCount = notifications.reduce(
    (count, n) => count + (!n.isRead ? 1 : 0),
    0,
  );

  return (
    <>
      <header className="main-padding flex h-[60px] w-full">
        <div
          className={
            "relative flex w-full items-center justify-between px-6 lg:hidden"
          }
        >
          {me && (
            <div className="align-center absolute left-1/2 flex -translate-x-1/2 justify-center whitespace-nowrap rounded-sm p-2 font-bold">
              <Icons.Coin className="size-16" />
              <Button
                className={twMerge(
                  me.wallet?.balance > 1000000 ? "text-xs" : "text-sm",
                )}
                onClick={() => {
                  toggleModal(EModalType.CASHIER, "open", {
                    type: "DEPOSIT",
                  });
                }}
                variant="sprite"
              >
                {commafy(me.wallet?.balance)}
                <FaPlus size={12} />
              </Button>
            </div>
          )}

          <Image
            src="/assets/logo-mobile.svg"
            alt="Logo"
            width={56}
            height={56}
            onClick={() => router.push("/")}
          />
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
                      toggleModal(EModalType.CASHIER, "open", {
                        type: "DEPOSIT",
                      });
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
                    toggleModal(EModalType.CASHIER, "open", {
                      type: "WITHDRAW",
                    });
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
                        setTabVisible(!tabVisible);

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
                    <div className="absolute right-0 top-0 flex size-4 items-center justify-center text-xs font-bold text-gold-main">
                      {readCount > 0
                        ? readCount > 25
                          ? "25+"
                          : readCount
                        : ""}
                    </div>
                  </div>
                  <div className="flex w-full items-center justify-between">
                    <div
                      className="flex items-center justify-center gap-4 rounded-md border border-primary bg-gradient-to-b from-primary/5 to-primary p-px"
                      onClick={() => {
                        navigateTo("/profile", false);
                      }}
                    >
                      <div className="cursor-pointer">
                        <Image
                          src={me.avatar}
                          width={40}
                          height={40}
                          alt="User Avatar"
                        />
                      </div>
                    </div>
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
    </>
  );
};

export { Header };
