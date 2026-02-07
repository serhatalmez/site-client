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
import { GameType } from "@/features/site/types";
import { useSocket } from "@/hooks/useSocket";
import { cn } from "@/lib/utils";

import WinsFeedItemCard from "./wins-feed-item-card";

// Constants
const MAX_ITEMS = 20;
const MINES_TILE_IMAGE =
  "https://cdn.csgold.bet/assets/v2/landing/mines_tile_card.webp";
const DICE_TILE_IMAGE = "/assets/icons/landing/dice_tile_card.webp"; // WILL CHANGE LATER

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
        amount:
          event.additionalInfo.gameType === GameType.MINES ||
          event.additionalInfo.gameType === GameType.ROULETTE
            ? event.additionalInfo.amount
            : event.amount,
        additionalInfo: event.additionalInfo,
      },
    ];
  }

  if (event.additionalInfo) {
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
              casePrice: number;
              caseSlug?: string;
              caseName?: string;
              battleId?: string;
            }
          ).items
        : [];

    return skinItems.map((skin) => ({
      id: `${event.kind}-${Math.random().toString(36).substring(2, 15)}`,
      user: base.user,
      kind: "SKINS",
      items: [skin],
      gameType: base.gameType,
      additionalInfo: event.additionalInfo,
      ts: base.ts,
    }));
  }

  return [];
};

const WinsFeed: React.FC = () => {
  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);

  const { data, isLoading } = useQuery({
    queryKey: ["LAST_DROPS"],
    queryFn: () => getLastDrops(10),
  });

  const handleWinEvent = useCallback((event: WinsEvent | WinsEvent[]) => {
    setFeedItems((prevItems) => {
      const newItems = Array.isArray(event)
        ? event.flatMap(createFeedItems)
        : createFeedItems(event);
      return [...newItems, ...prevItems].slice(0, MAX_ITEMS);
    });
  }, []);

  useSocket<WinsEvent>({ event: "service:live", handler: handleWinEvent });

  useEffect(() => {
    if (!data?.data) return;
    handleWinEvent(data.data);
  }, [data]);

  return (
    <div className="hide-scrollbar flex w-full gap-3 overflow-x-auto">
      {feedItems.map((it, i) => (
        <WinsFeedItemCard item={it} key={it.id} index={i}>
          {it.kind === "COINS" ? (
            <div className="flex size-full items-center justify-center">
              {it.gameType === "MINES" && (
                <Image
                  src={MINES_TILE_IMAGE}
                  alt="Mines Tile"
                  width={32}
                  className="z-20"
                  height={32}
                />
              )}
              {it.gameType === "DICE" && (
                <Image
                  src={DICE_TILE_IMAGE}
                  alt="Dice Tile"
                  width={32}
                  className="z-20"
                  height={32}
                  unoptimized
                />
              )}

              {it.gameType === "ROULETTE" && (
                <Image
                  src={
                    RouletteColorToImage[
                      it.additionalInfo.gameType === "ROULETTE"
                        ? it.additionalInfo.color
                        : "RED"
                    ]
                  }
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
                  "absolute size-3 opacity-75 bg-white blur z-10",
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
