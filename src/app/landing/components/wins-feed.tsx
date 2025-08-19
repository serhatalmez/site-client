"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";

import { getLastDrops } from "@/features/landing/domain";
import type { FeedItem, WinsEvent } from "@/features/landing/types";
import { useSocket } from "@/hooks/useSocket";
import Coin from "@/icons/coin.svg";

import WinsFeedItemCard from "./wins-feed-item-card";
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
        ? {
            ...base,
            kind: "COINS",
            amount: data.amount,
            rouletteColor: data.color,
          }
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

  useSocket<WinsEvent>({ event: "service:live", handler: onWin });

  const populateWinsFeed = async () => {
    const lastItems = await getLastDrops(10);
    if (!lastItems.data) return;
    const feedItems: FeedItem[] = lastItems.data.map((item) => {
      const base = {
        id: `${item.kind}-${Date.now()}`,
        user: {
          ...item.user,
          currentTier: item.user.currentTier,
        },
        gameType: item.gameType ?? "UNKNOWN",
        ts: Date.now(),
      };

      return item.kind === "COINS"
        ? {
            ...base,
            kind: "COINS",
            amount: item.amount,
            rouletteColor: item.color,
          }
        : {
            ...base,
            kind: "SKINS",
            items: item.items,
          };
    });

    setItems((prev) => {
      const next = [...feedItems, ...prev];
      return next.slice(0, MAX_ITEMS);
    });
  };

  useEffect(() => {
    populateWinsFeed();
  }, []);

  if (items.length === 0) return null;

  return (
    <>
      <div className=" flex items-center justify-between">
        <span className="text-white">Live Drops</span>
      </div>
      <div className="hide-scrollbar flex w-full gap-3 overflow-x-auto">
        {items.map((it) => (
          <WinsFeedItemCard item={it} key={it.id}>
            {it.kind === "COINS" ? (
              <Coin className="inline size-8" />
            ) : (
              <Image
                src={it.items[0]?.imageUrl}
                alt="skin"
                width={56}
                height={48}
              />
            )}
          </WinsFeedItemCard>
        ))}
      </div>
    </>
  );
};

export default WinsFeed;
