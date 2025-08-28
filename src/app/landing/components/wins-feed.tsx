"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import React, { useCallback, useEffect, useState } from "react";

import { Loader } from "@/components/loader";
import {
  RouletteColorToImage,
  SkinColorToClass,
} from "@/features/landing/constants";
import { getLastDrops } from "@/features/landing/domain";
import type { FeedItem, WinsEvent } from "@/features/landing/types";
import { useSocket } from "@/hooks/useSocket";
import { cn } from "@/lib/utils";

import WinsFeedItemCard from "./wins-feed-item-card";

// Constants
const MAX_ITEMS = 20;
const MINES_TILE_IMAGE =
  "https://cdn.csgold.bet/assets/v2/landing/mines_tile_card.webp";

const createFeedItems = (event: WinsEvent): FeedItem[] => {
  const base = {
    id: `${event.kind}-${Math.random().toString(36).substring(2, 15)}`,
    user: {
      ...event.user,
      currentTier: event.user.currentTier,
    },
    gameType: event.gameType ?? "UNKNOWN",
    ts: Date.now(),
  };

  if (event.kind === "COINS") {
    return [
      {
        ...base,
        kind: "COINS",
        amount: event.amount,
        rouletteColor: undefined,
      },
    ];
  }

  const skinItems =
    event.additionalInfo.gameType === "CASES" ||
    event.additionalInfo.gameType === "CASE_BATTLES"
      ? (
          event.additionalInfo as {
            gameType: "CASES" | "CASE_BATTLES";
            items: {
              imageUrl: string;
              price: number;
              colorKey?:
                | "GOLD"
                | "RED"
                | "PINK"
                | "BLUE"
                | "LIGHT_BLUE"
                | "GRAY";
            }[];
          }
        ).items
      : [];

  return skinItems.map((skin, index) => ({
    id: `${event.kind}-${Math.random().toString(36).substring(2, 15)}`,
    user: base.user,
    kind: "SKINS",
    items: [skin],
    gameType: base.gameType,
    ts: base.ts,
  }));
};

export const WinsFeed: React.FC = () => {
  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);

  const { data, isLoading } = useQuery({
    queryKey: ["LAST_DROPS"],
    queryFn: () => getLastDrops(10),
  });

  const handleWinEvent = useCallback((event: WinsEvent) => {
    setFeedItems((prevItems) => {
      const newItems = createFeedItems(event);
      return [...newItems, ...prevItems].slice(0, MAX_ITEMS);
    });
  }, []);

  useSocket<WinsEvent>({ event: "service:live", handler: handleWinEvent });

  useEffect(() => {
    if (!data?.data) return;

    const newFeedItems = data.data.flatMap(createFeedItems);
    setFeedItems((prevItems) => {
      const combinedItems = [...newFeedItems, ...prevItems];
      return combinedItems.slice(0, MAX_ITEMS);
    });
  }, [data]);

  return (
    <div className="hide-scrollbar flex w-full gap-3 overflow-x-auto">
      {feedItems.map((it, i) => (
        <WinsFeedItemCard item={it} key={it.id} index={i}>
          {it.kind === "COINS" ? (
            <div className="flex size-full items-center justify-center">
              {it.gameType === "MINES" && (
                <Image
                  src={
                    "https://cdn.csgold.bet/assets/v2/landing/mines_tile_card.webp"
                  }
                  alt="Mines Tile"
                  width={32}
                  className="z-20"
                  height={32}
                />
              )}

              {it.gameType === "ROULETTE" && (
                <Image
                  src={RouletteColorToImage[it.rouletteColor || "RED"]}
                  alt="Mines Tile"
                  width={32}
                  className="z-20"
                  height={32}
                />
              )}

              {/* <Coin className="inline size-8" /> */}
            </div>
          ) : (
            <div className="relative flex size-full items-center justify-center">
              <Image
                src={it.items[0]?.imageUrl}
                alt="skin"
                width={56}
                className="z-20"
                height={48}
              />
              <div
                className={cn(
                  "absolute size-4 bg-white blur z-10",
                  SkinColorToClass[it.items[0].colorKey || "GRAY"].glow,
                )}
              ></div>
            </div>
          )}
        </WinsFeedItemCard>
      ))}

      {isLoading && <Loader />}
    </div>
  );
};

export default WinsFeed;
