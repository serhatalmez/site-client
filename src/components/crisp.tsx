"use client";
import { ChatboxColors, Crisp } from "crisp-sdk-web";
import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";

const CrispChat = () => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const crispWebsiteId = process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID;

  useEffect(() => {
    if (!crispWebsiteId) return;
    Crisp.configure(crispWebsiteId, {
      autoload: false,
    });

    Crisp.load();

    Crisp.setColorTheme(ChatboxColors.Amber);
  }, [crispWebsiteId]);

  useEffect(() => {
    if (!me) return;

    $crisp.push(["do", "chat:hide"]);

    Crisp.chat.onChatClosed(() => {
      $crisp.push(["do", "chat:hide"]);
    });

    Crisp.user.setNickname(me?.displayName || "Guest");
    Crisp.user.setAvatar(me?.avatar || "");

    Crisp.session.onLoaded(() => {
      Crisp.session.setData({
        id: me?.id,
        steamId: me?.steamId,
        balance: me?.wallet?.balance,
      });
    });
  }, [me]);

  return null;
};

export default CrispChat;
