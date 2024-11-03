import type { SkinsbackGame, SkinsbackSkin } from "@/features/skinsback/types";

interface ISkinsbackCart {
  skins: SkinsbackSkin[];
  totalPrice: number;
}

interface ISkinsbackContextProps {
  skins: SkinsbackSkin[];
  isLoading: boolean;
  game: SkinsbackGame;
  depositUrl: string | null;
  cart: ISkinsbackCart;
  setGame: (game: SkinsbackGame) => void;
  fetchWithdraw: (game: SkinsbackGame) => void;
  makeWithdraw: () => void;
  fetchDepositUrl: () => void;
  addToCart: (skin: SkinsbackSkin) => void;
  removeFromCart: (skin: SkinsbackSkin) => void;
  removeAllFromCart: () => void;
}

export type { ISkinsbackCart, ISkinsbackContextProps };
