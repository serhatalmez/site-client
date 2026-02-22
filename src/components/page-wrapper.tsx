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
import { Button } from "./ui/button";
const hasChristmasDecorations = [
  // "/",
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
    pathname.startsWith("/match-betting") || pathname.startsWith("/ehweb");

  const paddingYClass = isMatchBetting ? "!p-0" : "";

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

      {pathname === "/" ||
        (pathname === "/rewards" && (
          <div className="pointer-events-none absolute left-0 top-0 h-screen w-full md:top-20">
            <Image
              src="/assets/landing-bg.png"
              alt="Landing Background"
              layout="fill"
              objectFit="cover"
              objectPosition="top"
            />
          </div>
        ))}

      <div className="sticky top-0 z-[99] flex flex-col w-full justify-center bg-transparent">
        <Header />
        {pathname === "/" && showAnnouncement && (
          <div className="bg-[#00FF6A] w-full p-3 ">
            <div className="flex items-center justify-between">
              <p className="text-dark-2 font-bold text-xs pointer-events-none select-none">
                CSGold has rebranded to CSGODiamonds, welcome to this exciting
                new era! Try our platform today.
              </p>

              <Button
                variant="link"
                size="sm"
                className="text-dark-2 font-bold text-xs hover:text-dark-1"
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

      <LazyMotion features={domAnimation}>
        <m.div
          key={pathname} // Add key to trigger animation on route change
          animate={{ opacity: 1, translateY: 0 }}
          initial={{ opacity: 0, translateY: 10 }}
          exit={{ opacity: 0, translateY: 20, transition: { duration: 0 } }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className={cn(
            "hide-scrollbar flex min-h-[calc(100vh-30px)] w-full justify-center",
            paddingYClass,
          )}
        >
          {children}
          <DebugPanel />
        </m.div>
      </LazyMotion>
      <Footer user={user} />
    </div>
  );
};

export { PageWrapper };

