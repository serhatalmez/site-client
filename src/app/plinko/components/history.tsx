"use client";

import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import DisplayUser from "@/components/display-user";
import { Tabs } from "@/components/tabs";
import { Icons } from "@/constants/icons";
import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";
import { useAppStore } from "@/features/app/store";
import type { IUserLastRoundsResponse } from "@/features/plinko/types";
import { settings } from "@/utils/settings";

import { plinkoPayoutToClassName } from "../utils/plinko-payout-to-color";

interface HistoryProps {
  data: IUserLastRoundsResponse;
}

const History = ({ data }: HistoryProps) => {
  const { history } = usePlinkoContext();
  const { me } = useAppStore();
  return (
    <div className="relative flex size-full flex-col gap-2.5 overflow-visible transition-all duration-500">
      {settings.eventMode === "xmas" && (
        <div className="absolute inset-x-0 -top-2 flex justify-center">
          <Image
            src="https://cdn.csgold.bet/assets/v2/xmas/snow_mid_plinko_history.webp"
            alt="snow"
            width={145}
            height={100}
            className="pointer-events-none z-50"
          />
        </div>
      )}
      <Tabs
        tabs={[
          {
            name: "All Plays",
            content: (
              <>
                {history.map((round, index) => (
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
                    <div className="flex w-full items-center justify-end gap-1">
                      <div className="text-gold-main">
                        {round.amount.toFixed(2)}
                      </div>
                      <Icons.Coin />
                    </div>
                  </div>
                ))}
              </>
            ),
          },
          {
            name: "My Plays",
            content: (
              <>
                {data.map((round, index) => (
                  <div
                    className="flex h-12 w-full items-center justify-between rounded-lg border border-gray-b px-2.5 py-1.5"
                    key={index}
                  >
                    <div className="flex w-full items-center gap-2.5">
                      {me && <DisplayUser user={me} noLevel />}
                      <div
                        className={twMerge(
                          "flex items-center justify-center rounded-lg border border-gray-b bg-gray-secondary px-2 py-1 text-sm",
                          plinkoPayoutToClassName(round.multiplier ?? 1, 1),
                        )}
                      >
                        <p>{round.multiplier?.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            ),
          },
        ]}
      />
    </div>
  );
};

export { History };
