"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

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

import Dice from "@/icons/dice.svg";
import Mines from "@/icons/mines.svg";
import WinsFeedItemCard from "./wins-feed-item-card";

// Constants
const MAX_ITEMS = 20;
const CARD_SHIFT_PX = 162;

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
          event.additionalInfo.gameType === GameType.ROULETTE ||
          event.additionalInfo.gameType === GameType.DICE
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
  const [recentIds, setRecentIds] = useState<string[]>([]);

  const { data, isLoading } = useQuery({
    queryKey: ["LAST_DROPS"],
    queryFn: () => getLastDrops(10),
  });

  const handleWinEvent = useCallback((event: WinsEvent | WinsEvent[]) => {
    const newItems = Array.isArray(event)
      ? event.flatMap(createFeedItems)
      : createFeedItems(event);
    const newIds = newItems.map((item) => item.id);

    setRecentIds(newIds);
    setFeedItems((prevItems) => {
      return [...newItems, ...prevItems].slice(0, MAX_ITEMS);
    });
  }, []);

  useSocket<WinsEvent>({ event: "service:live", handler: handleWinEvent });

  useEffect(() => {
    if (!data?.data) return;
    handleWinEvent(data.data);
  }, [data]);

  useEffect(() => {
    if (recentIds.length === 0) return;
    const timer = setTimeout(() => {
      setRecentIds([]);
    }, 450);

    return () => clearTimeout(timer);
  }, [recentIds]);

  return (
    <div
      className="hide-scrollbar flex w-full gap-2 overflow-x-auto"
      style={{
        WebkitMaskImage:
          "linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 90%, rgba(0,0,0,0) 100%)",
        maskImage:
          "linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 90%, rgba(0,0,0,0) 100%)",
      }}
    >
      <AnimatePresence initial={false}>
        {feedItems.map((it) => {
          const isNew = recentIds.includes(it.id);

          return (
            <motion.div
              key={it.id}
              layout="position"
              initial={isNew ? { x: -CARD_SHIFT_PX } : false}
              animate={{ x: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <WinsFeedItemCard item={it}>
                {it.kind === "COINS" ? (
                  <div className="flex size-full shrink-0 items-center justify-center">
                    {it.gameType === "MINES" && (
                      <Mines className="inline size-8 text-light-4" />
                    )}
                    {it.additionalInfo.gameType === "DICE" && (
                      <Dice className="inline size-8 text-light-4" />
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
                        alt="Roulette Tile"
                        width={32}
                        className="z-20"
                        height={32}
                      />
                    )}
                  </div>
                ) : (
                  <div className="relative flex size-full shrink-0 items-center justify-center">
                    <Image
                      src={it.items[0]?.imageUrl}
                      alt="skin"
                      width={56}
                      className="z-20"
                      height={48}
                    />
                    <div
                      className={cn(
                        "absolute size-3 opacity-75 bg-white blur-sm z-10",
                        SkinColorToClass[it.items[0].colorKey || "GRAY"].glow,
                      )}
                    ></div>
                  </div>
                )}
              </WinsFeedItemCard>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {isLoading && <Loader />}
    </div>
  );
};

export default WinsFeed;
