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
import { useAppContext } from "../AppContext";

const SkinsbackContext = createContext<ISkinsbackContextProps>({
  skins: [],
  page: 1,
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
  const { me } = useAppContext();
  const { setNewNotification } = useNotificationContext();
  const [skins, setSkins] = useState<SkinsbackSkin[]>([]);
  const [page, setPage] = useState(1);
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
      const newTotalPrice =
        cart.totalPrice + parseFloat((skin.price * 1.64).toFixed(2));

      const newSkins = [...cart.skins, skin];

      setCart({ skins: newSkins, totalPrice: newTotalPrice });
    }
  };

  const removeFromCart = (skin: SkinsbackSkin) => {
    const newSkins = cart.skins.filter((cartSkin) => cartSkin.id !== skin.id);

    const newTotalPrice =
      cart.totalPrice - parseFloat((skin.price * 1.64).toFixed(2));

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
    if (cart.skins.length === 0) {
      setNewNotification({
        message: "You need to select at least 1 item!",
        type: "info",
        timeoutMs: 3000,
      });

      return;
    }

    if (cart.totalPrice > (me?.wallet?.balance ?? 0)) {
      setNewNotification({
        message: "You don't have enough balance!",
        type: "error",
        timeoutMs: 3000,
      });

      return;
    }

    let sentSkins = 0;

    for (const skin of cart.skins) {
      const { success, data } = await makeSkinsbackWithdraw(
        game,
        Number(skin.id)
      );

      if (success) {
        sentSkins++;
      }
    }

    if (sentSkins === cart.skins.length) {
      setNewNotification({
        message: "All items have been sent!",
        type: "success",
        timeoutMs: 5000,
      });
    }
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
        page,
        game,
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
