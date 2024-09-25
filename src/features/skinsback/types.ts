type SkinsbackGame = "cs2" | "dota2" | "rust";

interface SkinsbackSticker {
  name: string;
  img: string;
  wear: number;
  slot: number;
}

interface SkinsbackExtraInfo {
  type: string;
  quality: string;
  rarity: string;
  exterior: string;
  weapon: string;
}

interface SkinsbackSkin {
  id: string;
  name: string;
  price: number;
  classid: string;
  instanceid: string;
  assetid: string;
  steamid: string;
  link: string;
  float: string;
  stickers: SkinsbackSticker[];
  name_tag: string | null;
  paint_index: number;
  paint_seed: number;
  extra: SkinsbackExtraInfo;
  source_id: number;
}

interface SkinsbackGetWithdrawResponse {
  status: string;
  last_update: number;
  items: SkinsbackSkin[];
}

type OfferStatus =
  | "creating_trade"
  | "waiting_accept"
  | "accepted"
  | "canceled"
  | "timeout"
  | "invalid_trade_token"
  | "user_not_tradeable"
  | "trade_create_error";

interface SkinsbackMakeWithdrawResponse {
  status: string;
  item: SkinsbackSkin;
  buy_id: number;
  offer_status: OfferStatus;
  balance_debited_sum: number;
}

interface SkinsbackMakeDepositResponse {
  status: string;
  url: string;
  transaction_id: number;
}

export type {
  SkinsbackGame,
  SkinsbackSkin,
  SkinsbackGetWithdrawResponse,
  SkinsbackMakeWithdrawResponse,
  SkinsbackMakeDepositResponse,
};
