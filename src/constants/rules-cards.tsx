import { Trans } from "@lingui/react/macro";
import { Ban } from "lucide-react";

import Support from "@/icons/support.svg";
import UserSafety from "@/icons/user-safety.svg";
const GameRulesCards = {
  CHAT: {
    title: <Trans id="chat.rules.title">Chat Rules</Trans>,
    className: "md:!max-w-[610px]",
    features: [
      {
        icon: UserSafety,
        text: <Trans id="Safe Environment">Safe Environment</Trans>,
      },
      {
        icon: Support,
        text: <Trans id="24/7 Moderation">24/7 Moderation</Trans>,
      },
      { icon: Ban, text: <Trans id="No-Spam Policy">No-Spam Policy</Trans> },
    ],
    rules: [
      <Trans key="chat.rules.1" id="chat.rules.1">
        1. Use appropriate language and maintain respectful communication at all
        times.
      </Trans>,
      <Trans key="chat.rules.2" id="chat.rules.2">
        2. Do not share personal information or request private details from
        others.
      </Trans>,
      <Trans key="chat.rules.3" id="chat.rules.3">
        3. Avoid spamming, excessive caps, or flooding the chat with repeated
        messages.
      </Trans>,
      <Trans key="chat.rules.4" id="chat.rules.4">
        4. Report any suspicious behavior or rule violations to moderators.
      </Trans>,
      <Trans key="chat.rules.5" id="chat.rules.5">
        5. No harassment, spam, or offensive content.
      </Trans>,
      <Trans key="chat.rules.6" id="chat.rules.6">
        6. Do not make trades outside the platform related to tips to avoid
        potential scams.
      </Trans>,
    ],
  },
};

export { GameRulesCards };
