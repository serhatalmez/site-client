"use client";

import { createContext, useContext, useEffect, useState } from "react";

import {
  ISkinsbackCart,
  ISkinsbackContextProps,
} from "@/contexts/SkinsbackContext/types";
import { SkinsbackGame, SkinsbackSkin } from "@/features/skinsback/types";
import {
  getSkinsbackWithdraw,
  makeSkinsbackDeposit,
  makeSkinsbackWithdraw,
} from "@/features/skinsback/domains";
import { Axios, AxiosError } from "axios";
import toast from "react-hot-toast";

const SkinsbackContext = createContext<ISkinsbackContextProps>({
  skins: [],
  isLoading: false,
  game: "cs2",
  depositUrl: null,
  cart: {
    skins: [],
    totalPrice: 0,
  },
  setGame: () => {},
  fetchWithdraw: () => {},
  makeWithdraw: () => {},
  fetchDepositUrl: () => {},
  addToCart: () => {},
  removeFromCart: () => {},
  removeAllFromCart: () => {},
});

const SkinsbackContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [skins, setSkins] = useState<SkinsbackSkin[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [game, setGame] = useState<SkinsbackGame>("cs2");
  const [depositUrl, setDepositUrl] = useState<string | null>(null);
  const [cart, setCart] = useState<ISkinsbackCart>({
    skins: [],
    totalPrice: 0,
  });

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
    const { success, data } = await getSkinsbackWithdraw(game);

    if (!success) {
      return;
    }

    setSkins(data.items);
  };

  useEffect(() => {
    fetchWithdraw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game]);

  const makeWithdraw = async () => {
    if (isLoading) {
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
        cart.skins.map((skin) => Number(skin.id))
      );

      if (success) {
        if (data.skins.length === cart.skins.length) {
          toast.success("All items have been sent!")
        } else if (data.skins.length > 0) {
          toast("Most of the items have been sent!")
        } else {
          toast.error("Something went wrong!")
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

  const fetchDepositUrl = async () => {
    const { success, data } = await makeSkinsbackDeposit();

    if (!success) {
      return;
    }

    setDepositUrl(data.url);
  };

  return (
    <SkinsbackContext.Provider
      value={{
        skins,
        game,
        isLoading,
        depositUrl,
        cart,
        setGame,
        fetchWithdraw,
        makeWithdraw,
        fetchDepositUrl,
        addToCart,
        removeFromCart,
        removeAllFromCart,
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
