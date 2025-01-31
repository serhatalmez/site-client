"use client";

import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import DisplayUser from "@/components/display-user";
import { Icons } from "@/constants/icons";
import { settings } from "@/utils/settings";

import { plinkoPayoutToClassName } from "../utils/plinko-payout-to-color";
import { usePlinkoStore } from "@/features/plinko/store";

const History = () => {
  const { history } = usePlinkoStore();

  return (
    <div className="relative flex size-full flex-col gap-2.5 overflow-visible transition-all duration-500">
      {settings.eventMode === "xmas" && (
        <div className="absolute inset-x-0 flex justify-center -top-2">
          <Image
            src="https://cdn.csgold.bet/assets/v2/xmas/snow_mid_plinko_history.webp"
            alt="snow"
            width={145}
            height={100}
            className="z-50 pointer-events-none"
          />
        </div>
      )}
      {history.map((round, index) => {
        return (
          <div
            className="flex h-12 w-full items-center justify-between rounded-lg border border-gray-b px-2.5 py-1.5"
            key={index}
          >
            <div className="flex w-full items-center gap-2.5">
              <DisplayUser user={round} noLevel />
              <div
                className={twMerge(
                  "flex items-center justify-center rounded-lg border border-gray-b bg-gray-secondary px-2 py-1 text-sm",
                  plinkoPayoutToClassName(round.multiplier, 1),
                )}
              >
                <p>{round.multiplier.toFixed(2)}</p>
              </div>
            </div>
            <div className="flex items-center justify-end w-full gap-1">
              <div className="text-gold-main">{round.amount.toFixed(2)}</div>
              <Icons.Coin />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export { History };
