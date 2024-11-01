"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

import { useAppContext } from "@/contexts/AppContext/AppContext";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

import { Button } from "@/components/ui/button";

import { games } from "@/constants/games";
import { IGame } from "@/types/games";

import { commafy } from "@/utils/commafy";

import "@/components/Header/Header.scss";
import { FaPlus } from "react-icons/fa";
import { LogoArea } from "../app-sidebar/LogoArea";
import { Icons } from "@/constants/icons";
import { Box } from "../Box";
import { twMerge } from "tailwind-merge";
import { SidebarTrigger } from "../ui/sidebar";

const Header = () => {
  const [showTopMenu, setShowTopMenu] = useState(false);
  const { me, isMobile } = useAppContext();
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

  console.log(isMobile);

  return (
    <header className="flex bg-dark-main h-[80px]">
      <div
        className={twMerge(
          isMobile
            ? "flex justify-between items-center w-full px-6 relative"
            : "hidden"
        )}
      >
        <div className="flex w-8 h-8">
          <SidebarTrigger />
        </div>
        {me && (
          <div className="absolute left-[50%] translate-x-[-50%] flex align-center justify-center rounded-sm p-2 font-bold whitespace-nowrap">
            <Image
              src="/assets/img/app/coin.svg"
              alt="Chips"
              width={16}
              height={16}
            />
            <Button
              className={twMerge(
                me.wallet?.balance > 1000000 ? "text-xs" : "text-sm"
              )}
              onClick={() => {
                toggleModal(EModalType.CASHIER, "open", {
                  type: "DEPOSIT",
                });
              }}
              variant={"sprite"}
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

      <div className="w-full h-full flex justify-between flex-col items-center">
        <div className="w-full h-full flex justify-between items-center pl-12 border-b border-gray-secondary">
          <LogoArea />
          {me && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center gap-4">
              <Box className="bg-dark-secondary border-[1px] border-gray-b rounded-lg flex items-center p-2">
                <Icons.Coin />
                <span className="text-sm text-gold-main ml-1.5 mr-3">
                  {commafy(me.wallet?.balance)}
                </span>
                <Button
                  size={"sm"}
                  variant={"deposit"}
                  shadows={"deposit"}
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
                size={"lg"}
                className="px-4"
                variant={"secondary"}
                onClick={() => {
                  toggleModal(EModalType.CASHIER, "open", {
                    type: "WITHDRAW",
                  });
                }}
              >
                <div className="flex items-center gap-1">
                  <Icons.Withdraw />
                  Withdraw
                </div>
              </Button>
            </div>
          )}

          <div className="flex items-center gap-2.5 mr-[20px] rounded-md ">
            {me ? (
              <>
                <Button
                  variant={"secondary"}
                  size={"default"}
                  className="px-2.5"
                >
                  <Icons.BellWhite />
                </Button>
                <div className="flex w-full items-center justify-between">
                  <div
                    className="flex items-center justify-center gap-4 bg-gradient-to-b from-primary/5 to-primary rounded-md p-[1px] border border-primary"
                    onClick={() => {
                      toggleModal(EModalType.PROFILE, "open");
                    }}
                  >
                    <div className="avatar">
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
                type="button"
                className="ml-2"
                onClick={() =>
                  navigateTo(
                    `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/steam`,
                    false
                  )
                }
              >
                <span style={{ letterSpacing: "2px" }} className="hide-extra">
                  SIGN IN
                </span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export { Header };
