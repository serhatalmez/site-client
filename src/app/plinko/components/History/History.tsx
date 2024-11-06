"use client";

import Image from "next/image";
import React from "react";

import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";

const History = () => {
  const { history } = usePlinkoContext();

  return (
    <div className="flex h-full w-1/4 rounded-xl border border-gray-17 bg-dark-secondary px-3 py-2">
      <div className="flex size-full flex-col gap-2.5">
        {history.map((round, index) => {
          return (
            <div
              className="flex h-12 w-full items-center justify-between rounded-md border border-[#1A1A1A] p-1.5"
              key={index}
            >
              <div className="flex w-full gap-2.5">
                <Image
                  src={round.avatar}
                  alt="avatar"
                  width={32}
                  height={32}
                  className="rounded-full border border-gray-21"
                />
                <div className="text-white">
                  <p>{round.isAnon}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export { History };
