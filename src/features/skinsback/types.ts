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
}

interface SkinsbackGetWithdrawResponse {
  status: string;
  last_update: number;
  items: SkinsbackSkin[];
}

interface SkinsbackPostWithdrawResponse {
  skins: SkinsbackSkin[];
  balance_debited_sum: number;
}

interface SkinsbackMakeDepositResponse {
  status: string;
  url: string;
  transaction_id: number;
}

export type {
  SkinsbackGame,
  SkinsbackGetWithdrawResponse,
  SkinsbackMakeDepositResponse,
  SkinsbackPostWithdrawResponse,
  SkinsbackSkin,
};
