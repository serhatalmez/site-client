import type { Dispatch, SetStateAction } from "react";

import type { SkinsbackGame, SkinsbackSkin } from "@/features/skinsback/types";

interface ISkinsbackCart {
  skins: SkinsbackSkin[];
  totalPrice: number;
}

interface ISkinsbackContextProps {
  skins: SkinsbackSkin[];
  page: number;
  minPrice: number | null;
  maxPrice: number | null;
  search: string | null;
  isLoading: boolean;
  game: SkinsbackGame | null;
  sort: "asc" | "desc";
  setSort: (sort: "asc" | "desc") => void;
  setGame: (game: SkinsbackGame) => void;
  cart: ISkinsbackCart;
  makeWithdraw: () => void;
  addToCart: (skin: SkinsbackSkin) => void;
  removeFromCart: (skin: SkinsbackSkin) => void;
  removeAllFromCart: () => void;
  setPage: Dispatch<SetStateAction<number>>;
  setMinPrice: (minPrice: number | null) => void;
  setMaxPrice: (maxPrice: number | null) => void;
  setSearch: (search: string | null) => void;
}

export type { ISkinsbackCart, ISkinsbackContextProps };
