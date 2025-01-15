import { ChatboxColors, Crisp } from "crisp-sdk-web";
import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";

const CrispChat = () => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  useEffect(() => {
    if (!me) return;

    const crispWebsiteId = process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID;

    if (!crispWebsiteId) {
      console.error("CRISP_WEBSITE_ID is not defined");
      return;
    }

    Crisp.configure(crispWebsiteId, {
      autoload: false,
    });

    Crisp.load();

    $crisp.push(["do", "chat:hide"]);

    Crisp.chat.onChatClosed(() => {
      // Optionally, you might want to re-hide the button if it somehow reappears
      $crisp.push(["do", "chat:hide"]);
    });

    Crisp.session.setData({
      steam_id: me.steamId,
      user_id: me.id,
      balance: me.wallet?.balance,
      role: me.role,
      deposited: me.totalDeposit,
      discord_id: me.discordId,
      twitter_id: me.twitterId,
      restricted: me.generalRestriction.isRestricted,
      restricted_reason: me.generalRestriction.description,
      restricted_until: me.generalRestriction.expiresAt,
      current_level: me.currentLevel,
    });
    Crisp.user.setNickname(me?.displayName || "Guest");
    Crisp.user.setAvatar(me?.avatar || "");

    Crisp.setColorTheme(ChatboxColors.Amber);

    // Commented out code for message picker remains unchanged
  }, [me]);

  return null;
};

export default CrispChat;