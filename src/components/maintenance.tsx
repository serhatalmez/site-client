"use client";

import Image from "next/image";
import { twMerge } from "tailwind-merge";

import Discord from "@/icons/discord.svg";
import Instagram from "@/icons/instagram.svg";
import Twitter from "@/icons/twitter.svg";
import { settings } from "@/utils/settings";

import { Button } from "./ui/button";

const MaintenancePage = () => {
  return (
    <div
      className={twMerge(
        "fixed z-99999999 flex h-screen w-screen items-center justify-center bg-maintenance-bg",
      )}
    >
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="flex flex-col items-center gap-6 max-md:gap-7">
          <Image
            src="/shared/diamonds/logo.webp"
            alt="CSGODIAMONDS"
            className="-mb-2"
            width={205}
            height={52}
            priority
          />

          <div className="flex flex-col items-center gap-3 sm:gap-4 px-4">
            <div className="text-xl sm:text-2xl md:text-3xl font-medium text-white text-center">
              Site is currently down for maintenance.
            </div>
            <div className="w-11/12 sm:w-4/5 max-w-md text-center text-sm sm:text-base leading-normal text-foreground/70">
              We'll be back soon!
            </div>
          </div>

          <div className="z-99999999 mt-2.5 flex items-center justify-center gap-2">
            <Button
              variant={"secondary"}
              size={"icon"}
              onClick={() => {
                window.open(
                  "https://discord.com/invite/csgodiamonds",
                  "_blank",
                );
              }}
            >
              <Discord className="size-6!" />
            </Button>
            <Button
              variant={"secondary"}
              size={"icon"}
              onClick={() => {
                window.open("https://x.com/csgodiamondscom", "_blank");
              }}
            >
              <Twitter className="size-6!" />
            </Button>
            <Button
              variant={"secondary"}
              size={"icon"}
              onClick={() => {
                window.open(
                  "https://www.instagram.com/csgodiamondscom/",
                  "_blank",
                );
              }}
            >
              <Instagram className="size-6!" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export { MaintenancePage };
