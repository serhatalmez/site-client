import type { GameType } from "@/features/site/types";
import type { IMinUser } from "@/features/user/types";

interface FeedItemBase {
  id: string;
  gameType: string;
  user: Pick<IMinUser, "username" | "avatar"> & { currentTier: string };
  ts: number;
}

interface FeedItemCoins extends FeedItemBase {
  kind: "COINS";
  amount: number;
  rouletteColor?: "RED" | "BLACK" | "GOLD" | "BAIT";
}

interface FeedItemSkins extends FeedItemBase {
  kind: "SKINS";
  items: { imageUrl: string; price: number; colorKey?: string }[];
}

type FeedItem = FeedItemCoins | FeedItemSkins;

type WinsEvent =
  | {
      kind: "SKINS";
      gameType: Extract<GameType, "CASE_BATTLES" | "CASES">;
      user: Pick<IMinUser, "username" | "avatar"> & { currentTier: string };
      items: { imageUrl: string; price: number; colorKey?: string }[];
    }
  | {
      kind: "COINS";
      gameType: GameType | null;
      user: Pick<IMinUser, "username" | "avatar"> & { currentTier: string };
      amount: number;
      color?: "RED" | "BLACK" | "GOLD" | "BAIT";
    };

export type { FeedItem, FeedItemBase, FeedItemCoins, FeedItemSkins, WinsEvent };
