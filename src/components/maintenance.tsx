"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

import { useAppStore } from "@/features/app/store";
import type { IMaintenance } from "@/features/site/types";
import Discord from "@/icons/discord.svg";
import Twitter from "@/icons/twitter.svg";
import { settings } from "@/utils/settings";

import { Button } from "./ui/button";

const MaintenancePage = () => {
  const { serverInfo } = useAppStore();
  const [activeMaintenances, setActiveMaintenances] = useState<IMaintenance[]>(
    [],
  );
  useEffect(() => {
    if (serverInfo?.maintenances) {
      setActiveMaintenances([]);
      Object.values(serverInfo.maintenances).forEach((maintenance) => {
        if (maintenance.isActive) {
          setActiveMaintenances((prev) => [...prev, maintenance]);
        }
      });
    }
  }, [serverInfo]);

  if (activeMaintenances.length === 0) {
    return null;
  }

  return (
    <div
      className={twMerge(
        "fixed z-[99999999] flex h-screen w-screen items-center justify-center bg-maintenance-bg",
      )}
    >
      <div className="relative flex size-full justify-center py-16 max-md:py-8">
        <div className="absolute bottom-0 left-6 flex w-full justify-center max-md:hidden">
          <Image
            src={"/assets/v2/maintenance/maintenance-artwork.png"}
            alt="Maintenance Artwork"
            width={1154}
            height={650}
          />
        </div>
        <div className="absolute bottom-0 left-0 flex h-2/5 w-full justify-center bg-maintenance-artwork bg-cover bg-center md:hidden" />

        <div className="flex flex-col items-center gap-6 max-md:gap-7">
          <Image
            src={
              settings.eventMode !== "xmas"
                ? "https://cdn.csgold.bet/assets/v2/logo.svg"
                : "https://cdn.csgold.bet/assets/v2/xmas/xmas-logo-v2.svg"
            }
            alt="CSGOLD.bet"
            className="-mb-2"
            width={205}
            height={52}
            priority
          />
          {Object.values(activeMaintenances).map((maintenance, index) => (
            <div className="flex flex-col items-center gap-4" key={index}>
              <div className="text-2xl font-medium text-white">
                {maintenance.title}
              </div>
              <div className="w-4/5 text-center text-base leading-none text-foreground/70">
                {maintenance.description}
              </div>
            </div>
          ))}
          <div className="z-[99999999] mt-2.5 flex items-center justify-center gap-2">
            <Button
              variant={"secondary"}
              size={"icon"}
              onClick={() => {
                window.open("https://discord.com/invite/csgoldbet", "_blank");
              }}
            >
              <Discord className="!size-6" />
            </Button>
            <Button
              variant={"secondary"}
              size={"icon"}
              onClick={() => {
                window.open("https://x.com/csgoldbet", "_blank");
              }}
            >
              <Twitter className="!size-6" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export { MaintenancePage };
