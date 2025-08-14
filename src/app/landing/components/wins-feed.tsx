"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";

import { useSocket } from "@/hooks/useSocket";
import { cn } from "@/lib/utils";
import { GameType } from "@/features/site/types";
import type { IMinUser } from "@/features/user/types";
import { LevelArea } from "@/components/level-area";
import { Icons } from "@/constants/icons";

type WinsEvent =
  | {
      kind: "SKINS";
      gameType: Extract<GameType, "CASE_BATTLES" | "CASES">;
      user: Pick<IMinUser, "username" | "avatar"> & { currentTier: string };
      items: { imageUrl: string; price: number }[];
    }
  | {
      kind: "COINS";
      gameType: GameType | null;
      user: Pick<IMinUser, "username" | "avatar"> & { currentTier: string };
      amount: number;
    };

interface FeedItemBase {
  id: string;
  gameType: string;
  user: Pick<IMinUser, "username" | "avatar"> & { currentTier: string };
  ts: number;
}

interface FeedItemCoins extends FeedItemBase {
  kind: "COINS";
  amount: number;
}

interface FeedItemSkins extends FeedItemBase {
  kind: "SKINS";
  items: { imageUrl: string; price: number }[];
}

type FeedItem = FeedItemCoins | FeedItemSkins;

const MAX_ITEMS = 20;

export const WinsFeed: React.FC = () => {
  const [items, setItems] = useState<FeedItem[]>([]);

  const onWin = (data: WinsEvent) => {
    const base = {
      id: `${data.kind}-${Date.now()}`,
      user: {
        ...data.user,
        currentTier: data.user.currentTier,
      },
      gameType: data.gameType ?? "UNKNOWN",
      ts: Date.now(),
    };

    const newItem: FeedItem =
      data.kind === "COINS"
        ? { ...base, kind: "COINS", amount: data.amount }
        : {
            ...base,
            kind: "SKINS",
            items: data.items,
          };

    setItems((prev) => {
      const next = [newItem, ...prev];
      return next.slice(0, MAX_ITEMS);
    });
  };

  useSocket<WinsEvent>({ event: "game:wins:add", handler: onWin });

  if (items.length === 0) return null;

  return (
    <>
      <div className=" flex items-center justify-between">
        <span className="text-white">Live Drops</span>
      </div>
      <div className="hide-scrollbar flex gap-3 overflow-x-auto">
        {items.map((it) => (
          <div
            key={it.id}
            className={cn(
              "rounded-md border border-gray-b bg-dark-5 flex items-center w-48 h-16 p-3",
            )}
          >
            {it.kind === "COINS" ? (
              <div className="flex w-full items-center gap-3">
                <Image
                  src={"/assets/gold-bag.webp"}
                  alt="coins"
                  width={48}
                  height={42}
                />
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <Image
                      className={"h-[9px] min-w-[8px]"}
                      src={`/assets/${it.user.currentTier.toLowerCase()}.webp`}
                      alt={it.user.currentTier}
                      width={8}
                      height={9}
                    />
                    <span className="text-sm text-light-2">
                      {it.user.username}
                    </span>
                  </div>
                  <span className="text-sm text-light-1 flex items-center gap-1">
                    <Icons.Coin className="inline size-3" />
                    {it.amount}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex w-full items-center gap-3">
                <Image
                  src={it.items[0]?.imageUrl}
                  alt="skin"
                  width={56}
                  height={48}
                />
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <Image
                      className={"h-[9px] min-w-[8px]"}
                      src={`/assets/${it.user.currentTier.toLowerCase()}.webp`}
                      alt={it.user.currentTier}
                      width={8}
                      height={9}
                    />
                    <span className="text-sm text-light-2">
                      {it.user.username}
                    </span>
                  </div>
                  <span className="text-sm text-light-1 flex items-center gap-1">
                    <Icons.Coin className="inline size-3" />
                    {it.items[0]?.price ?? 0}
                  </span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default WinsFeed;
