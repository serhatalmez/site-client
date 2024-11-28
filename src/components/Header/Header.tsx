"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
// import { FaPlus } from "react-icons/fa";
import { twMerge } from "tailwind-merge";


import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useAppContext } from "@/contexts/AppContext/AppContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { useNotificationContext } from "@/contexts/NotificationContext/NotificationContext";
import { commafy } from "@/utils/commafy";

import { LogoArea } from "../app-sidebar/LogoArea";
import { Box } from "../Box";
import { Cashier } from "../Modals/Cashier";
import { Crypto } from "../Modals/Crypto";
import { PlusIcon } from "lucide-react";

const Header = () => {
  const { me, setTabsState, tabsState } = useAppContext();
  const { setTabVisible, tabVisible } = useNotificationContext();
  const { toggleModal } = useModalContext();
  // const {} = useAppContext();

  const router = useRouter();

  const navigateTo = (url: string, newTab = true) => {
    if (newTab) {
      window.open(url, "_blank");
    } else {
      window.open(url, "_self")?.focus();
    }
  };

  return (
    <>
      <header className="main-padding flex h-[60px] w-full">
        
        <div
          className={
            "relative flex w-full items-center justify-between lg:hidden"
          }
        >
          <div className="flex items-center gap-2">
            <Button
              onClick={() => {
                setTabsState("sidebar", !tabsState.sidebar); 
              }}
              variant="secondary"
            >
              <Icons.Sidebar />
            </Button>
            <Image
              src="/assets/logo-mobile.svg"
              alt="Logo"
              width={56}
              height={56}
              className="max-md:size-12"
              onClick={() => router.push("/")}
            />
          </div>


          {me && (
            <div className="absolute flex justify-center gap-0 p-2 font-bold -translate-x-1/2 rounded-sm align-center left-1/2 whitespace-nowrap">
              <Button
                className={twMerge(
                  me.wallet?.balance > 1000000 ? "text-xs" : "text-sm",
                )}
                onClick={() => {
                  toggleModal(EModalType.CASHIER, "open", {
                    type: "DEPOSIT",
                  });
                }}
                variant="outline"
                // variant="sprite"
              >
                <Icons.Coin />
                <span className="text-primary">
                  {commafy(me.wallet?.balance)}
                </span>
                <PlusIcon className="text-primary"/>
              </Button>
            </div>
          )}
              <Button
                onClick={() => {
                  setTabsState("chat", !tabsState.chat); 
                }}
                variant="secondary"
              >
                <Icons.ChatToggle className="rotate-180"/>
              </Button>
        </div>
        

        <div className="flex-col items-center justify-between hidden size-full lg:flex">
          <div className="flex items-center justify-between size-full">
            <LogoArea />
            {me && (
              <div className="absolute flex items-center gap-2 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2">
                <Box className="flex items-center p-1 pl-3 border rounded-lg border-gray-b bg-dark-secondary">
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
                  <Button
                    variant="secondary"
                    className="px-3"
                    onClick={() => {
                      setTabVisible(!tabVisible);
                    }}
                  >
                    <Icons.Bell />
                  </Button>
                  <div className="flex items-center justify-between w-full">
                    <div
                      className="flex items-center justify-center gap-4 p-px border rounded-md border-primary bg-gradient-to-b from-primary/5 to-primary"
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
      <Cashier />
      <Crypto />
    </>
  );
};

export { Header };
