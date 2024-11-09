import { SkinsbackGame, SkinsbackSkin } from "@/features/skinsback/types";

interface ISkinsbackCart {
  skins: SkinsbackSkin[];
  totalPrice: number;
}

interface ISkinsbackContextProps {
  skins: SkinsbackSkin[];
  isLoading: boolean;
  game: SkinsbackGame | null;
  cart: ISkinsbackCart;
  fetchWithdraw: (game: SkinsbackGame) => Promise<void>;
  makeWithdraw: () => void;
  addToCart: (skin: SkinsbackSkin) => void;
  removeFromCart: (skin: SkinsbackSkin) => void;
  removeAllFromCart: () => void;
}

export type { ISkinsbackCart, ISkinsbackContextProps };
