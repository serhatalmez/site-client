"use client";

import { domAnimation, LazyMotion } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef } from "react";

import type { IUser } from "@/features/user/types";
import { cn } from "@/lib/utils";
import { settings } from "@/utils/settings";

import CloseIcon from "@/icons/close.svg";
import React from "react";
import ChristmasDecorations from "./christmas-decorations";
import DebugPanel from "./debug-panel";
import Footer from "./footer";
import { Header } from "./header/header";

const hasChristmasDecorations = [
  "/",
  "/battles",
  "/match-betting",
  "/upgrader",
  "/mines",
  "/cases",
  "/spin",
];

const PageWrapper = ({
  children,
  user,
}: {
  children: ReactNode;
  user: IUser | null;
}) => {
  const pathname = usePathname();
  const [showAnnouncement, setShowAnnouncement] = React.useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const isMatchBetting =
    pathname.startsWith("/match-betting") || pathname.startsWith("/sports");

  const paddingYClass = isMatchBetting ? "" : "py-4 lg:py-8";

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [pathname]);

  return (
    <div
      ref={containerRef}
      // mobile navbar pb-16
      data-page-wrapper="true"
      data-match-betting={isMatchBetting ? "true" : "false"}
      className={`hide-scrollbar relative flex min-w-0 flex-1 flex-col max-md:pb-16`}
    >
      {settings.eventMode === "xmas" &&
        hasChristmasDecorations.includes(pathname) && <ChristmasDecorations />}

      <div className="sticky top-0 z-[99] flex w-full justify-center bg-transparent">
        <Header />
        {pathname === "/" && showAnnouncement && (
          <div className="w-full bg-[#00FF6A] p-3 ">
            <div className="flex items-center justify-between">
              <p className="pointer-events-none select-none text-xs font-bold text-dark-2">
                CSGold has rebranded to CSGODiamonds, welcome to this exciting
                new era! Try our platform today.
              </p>

              <Button
                variant="link"
                size="sm"
                className="text-xs font-bold text-dark-2 hover:text-dark-1"
                onClick={() => {
                  setShowAnnouncement(false);
                }}
              >
                <CloseIcon className="size-3.5" />
              </Button>
            </div>
          </div>
        )}
      </div>
      <div className="w-full">
        <LazyMotion features={domAnimation}>
          <m.div
            key={pathname} // Add key to trigger animation on route change
            animate={{ opacity: 1, translateY: 0 }}
            initial={{ opacity: 0, translateY: 30 }}
            transition={{ duration: 0.5 }}
            className={cn(
              "hide-scrollbar flex min-h-[calc(100vh-60px)] w-full justify-center",
              paddingYClass,
            )}
          >
            {children}
            <DebugPanel />
          </m.div>
        </LazyMotion>
        <Footer user={user} />
      </div>
    </div>
  );
};

export { PageWrapper };
