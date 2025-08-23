"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  RouletteColorToImage,
  SkinColorToClass,
} from "@/features/landing/constants";
import { getLastDrops } from "@/features/landing/domain";
import type { FeedItem, WinsEvent } from "@/features/landing/types";
import { useSocket } from "@/hooks/useSocket";
import { cn } from "@/lib/utils";

import WinsFeedItemCard from "./wins-feed-item-card";

const MAX_ITEMS = 20;
import { useRouter } from "next/navigation";

import { getGameIcon } from "@/app/profile/components/bets";
import { games } from "@/constants/games";
import type { GameType } from "@/features/site/types";

export const WinsFeed: React.FC = () => {
  const router = useRouter();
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
    const feedItems: FeedItem[] = [];
    lastItems.data.forEach((item) => {
      const base = {
        id: `${item.kind}-${Math.random().toString(36).substring(2, 15)}`,
        user: {
          ...item.user,
          currentTier: item.user.currentTier,
        },
        gameType: item.gameType ?? "UNKNOWN",
        ts: Date.now(),
      };
      if (item.kind === "SKINS") {
        item.items.forEach((skin, index) => {
          feedItems.push({
            id: base.id + "-" + index,
            user: base.user,
            kind: "SKINS",
            items: [skin],
            gameType: base.gameType,
            ts: base.ts,
          });
        });
      } else {
        feedItems.push({
          ...base,
          kind: "COINS",
          amount: item.amount,
          rouletteColor: item.color,
        });
      }
    });

    setItems((prev) => {
      const next = [...feedItems, ...prev];
      return next.slice(0, MAX_ITEMS);
    });
  };

  useEffect(() => {
    populateWinsFeed();
  }, []);

  const handleGameRedirect = (gameType: GameType) => {
    const game = games[gameType];
    if (game) {
      router.push(game.routes[0]);
    }
  };

  if (items.length === 0) return null;

  return (
    <>
      <div className=" flex items-center justify-between">
        <span className="text-white">Live Drops</span>
      </div>
      <div className="hide-scrollbar flex w-full gap-3 overflow-x-auto">
        {items.map((it) => (
          <TooltipProvider delayDuration={0} key={it.id}>
            <Tooltip>
              <TooltipTrigger
                onClick={() => handleGameRedirect(it.gameType as GameType)}
              >
                <WinsFeedItemCard item={it}>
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
              </TooltipTrigger>
              <TooltipContent className="flex items-center gap-1 ">
                <div className="flex items-center justify-center">
                  {getGameIcon(it.gameType as GameType)}
                </div>
                <span className="capitalize">
                  {it.gameType === "ROULETTE"
                    ? "Spin"
                    : it.gameType.toLowerCase().replace("_", " ")}
                </span>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        ))}
      </div>
    </>
  );
};

export default WinsFeed;
