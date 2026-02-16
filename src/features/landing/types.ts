import type { GameType } from "@/features/site/types";
import type { IMinUser } from "@/features/user/types";

// ColorKey type matching the backend
type ColorKey = "GOLD" | "RED" | "PINK" | "BLUE" | "LIGHT_BLUE" | "GRAY";

interface FeedItemBase {
  id: string;
  gameType: string;
  user: Pick<IMinUser, "username" | "avatar"> & { currentTier: string };
  ts: number;
  kind: string;
  additionalInfo: GameAdditionalInfo;
}

interface FeedItemCoins extends FeedItemBase {
  kind: "COINS";
  amount: number;
}

interface FeedItemSkins extends FeedItemBase {
  kind: "SKINS";
  items: { imageUrl: string; price: number; colorKey?: ColorKey }[];
}

type FeedItem = FeedItemCoins | FeedItemSkins;

type GameAdditionalInfo =
  | {
      gameType: "CASES" | "CASE_BATTLES";
      items: { imageUrl: string; price: number; colorKey?: string }[];
      casePrice: number;
      caseSlug?: string;
      caseName?: string;
      battleId?: string;
    }
  | {
      gameType: "UPGRADER";
      items: { imageUrl: string; price: number; colorKey?: string }[];
      amount: number;
    }
  | {
      gameType: "DICE";
      amount: number;
      multiplier: number;
      rolled: number;
      won: boolean;
    }
  | {
      gameType: "ROULETTE";
      amount: number;
      color: "RED" | "BLACK" | "GOLD" | "BAIT";
    }
  | {
      gameType: Exclude<
        GameType,
        "CASES" | "CASE_BATTLES" | "UPGRADER" | "ROULETTE" | "DICE"
      >;
      amount: number;
    };

type WinsEvent =
  | {
      kind: "SKINS";
      gameType: GameType;
      user: Pick<IMinUser, "username" | "avatar" | "id"> & {
        currentTier: string;
      };
      additionalInfo: GameAdditionalInfo;
    }
  | {
      kind: "COINS";
      gameType: GameType;
      user: Pick<IMinUser, "username" | "avatar" | "id"> & {
        currentTier: string;
      };
      amount: number;
      additionalInfo: GameAdditionalInfo;
    };

export type {
  ColorKey,
  FeedItem,
  FeedItemBase,
  FeedItemCoins,
  FeedItemSkins,
  GameAdditionalInfo,
  WinsEvent
};

