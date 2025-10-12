"use client";
import { ChatboxColors, Crisp } from "crisp-sdk-web";
import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";

const CrispChat = () => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const crispWebsiteId = "b4f3512a-e452-4694-bcb3-028da9d8d4e3";

  const generateSupportFull = (
    id: string,
    username: string,
    email: string | null,
    steamId: string | null,
    hash: string,
  ) => {
    const hashString = `${id}-${username}-${email ?? ""}-${steamId ?? ""}`;

    const encoded = Buffer.from(hashString, "utf8").toString("base64");

    return `${encoded}.${hash}`;
  };

  useEffect(() => {
    if (!crispWebsiteId) return;
    Crisp.configure(crispWebsiteId, {
      autoload: false,
    });

    Crisp.load();

    Crisp.setColorTheme(ChatboxColors.Amber);
  }, [crispWebsiteId]);

  useEffect(() => {
    $crisp.push(["do", "chat:hide"]);

    Crisp.chat.onChatClosed(() => {
      $crisp.push(["do", "chat:hide"]);
    });

    if (!me) return;

    Crisp.user.setNickname(me?.username || "Guest");
    Crisp.user.setAvatar(me?.avatar || "");

    Crisp.session.onLoaded(() => {
      Crisp.session.setData({
        id: me.id,
        username: me.username,
        email: me.email || "",
        steamId: me.steamId,
        supportHash: me.supportHash,
        supportFull: generateSupportFull(
          me.id,
          me.username,
          me.email,
          me.steamId,
          me.supportHash,
        ),
      });
    });
  }, [me]);

  return null;
};

export default CrispChat;
