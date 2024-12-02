"use client";

import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import { Icons } from "@/constants/icons";
import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";

import { plinkoPayoutToClassName } from "../../utils/plinkoPayoutToColor";

const History = () => {
  const { history } = usePlinkoContext();

  return (
    <div className="flex size-full flex-col justify-between transition-all duration-500">
      {history.map((round, index) => {
        return (
          <div
            className="flex h-12 w-full items-center justify-between rounded-lg border border-gray-1a px-2.5 py-1.5"
            key={index}
          >
            <div className="flex w-full items-center gap-2.5">
              <Image
                src={round.avatar}
                alt="avatar"
                width={32}
                height={32}
                className="rounded-full border border-gray-21"
              />
              <div className="text-white">
                <p>{round.displayName}</p>
              </div>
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
              <div className="text-primary">{round.amount.toFixed(2)}</div>
              <Icons.Coin />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export { History };
