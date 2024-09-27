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
import { useNotificationContext } from "../NotificationContext";
import { Axios, AxiosError } from "axios";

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
  const { setNewNotification } = useNotificationContext();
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
      setNewNotification({
        message: "You need to select at least 1 item!",
        type: "info",
        timeoutMs: 3000,
      });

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
          setNewNotification({
            message: "All items have been sent!",
            type: "success",
            timeoutMs: 5000,
          });
        } else if (data.skins.length > 0) {
          setNewNotification({
            message: "Most of the items have been sent!",
            type: "info",
            timeoutMs: 5000,
          });
        } else {
          setNewNotification({
            message: "Something went wrong!",
            type: "error",
            timeoutMs: 3000,
          });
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
        setNewNotification({
          message: "You don't have enough balance!",
          type: "error",
          timeoutMs: 3000,
        });
      } else {
        setNewNotification({
          message: "Something went wrong!",
          type: "error",
          timeoutMs: 3000,
        });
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
