"use client";

import type { AxiosError } from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

import type {
  ISkinsbackCart,
  ISkinsbackContextProps,
} from "@/contexts/SkinsbackContext/types";
import {
  getSkinsbackWithdraw,
  makeSkinsbackWithdraw,
} from "@/features/skinsback/domains";
import type { SkinsbackGame, SkinsbackSkin } from "@/features/skinsback/types";

const SkinsbackContext = createContext<ISkinsbackContextProps | null>(null);

const SkinsbackContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [skins, setSkins] = useState<SkinsbackSkin[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [game, setGame] = useState<SkinsbackGame | null>(null);
  const [cart, setCart] = useState<ISkinsbackCart>({
    skins: [],
    totalPrice: 0,
  });
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<"asc" | "desc">("desc");
  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [search, setSearch] = useState<string | null>(null);
  const [previousFilters, setPreviousFilters] = useState({
    game,
    minPrice,
    maxPrice,
    search,
    sort,
  });
  const [hasMoreSkins, setHasMoreSkins] = useState(true);
  const [emptyRequestsCount, setEmptyRequestsCount] = useState(0);

  const addToCart = (skin: SkinsbackSkin) => {
    const isInCart = cart.skins.some((cartSkin) => cartSkin.id === skin.id);

    if (isInCart) {
      removeFromCart(skin);
    } else {
      const newTotalPrice = cart.totalPrice + skin.price;

      const newSkins = [...cart.skins, skin];

      setCart({ skins: newSkins, totalPrice: newTotalPrice });
    }
  };

  const removeFromCart = (skin: SkinsbackSkin) => {
    const newSkins = cart.skins.filter((cartSkin) => cartSkin.id !== skin.id);

    const newTotalPrice = cart.totalPrice - skin.price;

    setCart({ skins: newSkins, totalPrice: newTotalPrice });
  };

  const removeAllFromCart = () => {
    setCart({ skins: [], totalPrice: 0 });
  };

  const fetchWithdraw = async () => {
    if (!game || isLoading || !hasMoreSkins) return;

    setIsLoading(true);
    const { success, data } = await getSkinsbackWithdraw(
      game,
      page,
      sort,
      minPrice,
      maxPrice,
      search,
    );

    if (success && data) {
      if (data.items.length > 0) {
        setSkins((prev) =>
          page === 1 ? data.items : [...prev, ...data.items],
        );
        setEmptyRequestsCount(0);
        setHasMoreSkins(true);
      } else {
        const newEmptyCount = emptyRequestsCount + 1;
        setEmptyRequestsCount(newEmptyCount);
        if (newEmptyCount >= 3) {
          setHasMoreSkins(false);
        }
      }
    }
    setIsLoading(false);
  };

  useEffect(() => {
    const filtersHaveChanged =
      previousFilters.game !== game ||
      previousFilters.minPrice !== minPrice ||
      previousFilters.maxPrice !== maxPrice ||
      previousFilters.search !== search ||
      previousFilters.sort !== sort;

    if (filtersHaveChanged) {
      setPage(1);
      setSkins([]);
      setHasMoreSkins(true);
      setEmptyRequestsCount(0);
      setPreviousFilters({ game, minPrice, maxPrice, search, sort });
    }
    fetchWithdraw();
  }, [game, page, minPrice, maxPrice, search, sort]);

  const makeWithdraw = async () => {
    if (isLoading) {
      return;
    }

    if (!game) {
      return;
    }

    if (cart.skins.length === 0) {
      toast("You need to select at least 1 item!");

      return;
    }

    setIsLoading(true);

    try {
      const { success, data } = await makeSkinsbackWithdraw(
        game,
        cart.skins.map((skin) => Number(skin.id)),
      );

      if (success && data) {
        if (data.skins.length === cart.skins.length) {
          toast.success("All items have been sent!");
        } else if (data.skins.length > 0) {
          toast("Most of the items have been sent!");
        } else {
          toast.error("Something went wrong!");
        }

        removeAllFromCart();
      }
    } catch (e) {
      if (
        (
          (e as AxiosError).response?.data as {
            success: boolean;
            message: string;
          }
        ).message === "wallet.error.wallet_insufficient_balance"
      ) {
        toast.error("You don't have enough balance!");
      } else {
        toast.error("Something went wrong!");
      }
    }

    setIsLoading(false);
  };

  return (
    <SkinsbackContext.Provider
      value={{
        skins,
        game,
        setGame,
        isLoading,
        cart,
        makeWithdraw,
        addToCart,
        removeFromCart,
        removeAllFromCart,
        page,
        setPage,
        minPrice,
        setMinPrice,
        maxPrice,
        setMaxPrice,
        search,
        setSearch,
        sort,
        setSort,
      }}
    >
      {children}
    </SkinsbackContext.Provider>
  );
};

const useSkinsbackContext = () => {
  return useContext(SkinsbackContext) as Required<ISkinsbackContextProps>;
};

export { SkinsbackContext, SkinsbackContextProvider, useSkinsbackContext };
