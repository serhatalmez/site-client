"use client";

import { Crisp } from "crisp-sdk-web";
import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";

const CrispChat = () => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  useEffect(() => {
    if (!me) return;
    Crisp.configure("dd8a7bfd-d9a9-4ade-9d2c-eaad22774b55");
    Crisp.session.setData({
      id: me?.id,
      steamId: me?.steamId,
      balance: me?.wallet.balance,
      walletId: me?.wallet.id,
      twoFactorEnabled: me?.twoFactorEnabled,
      role: me?.role,
      KYC: me?.generalRestriction,
    });
    Crisp.user.setNickname(me?.displayName || "Guest");
    Crisp.user.setAvatar(me?.avatar || "");
  }, [me]);

  return null;
};

export default CrispChat;
