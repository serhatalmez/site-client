import { msg } from "@lingui/core/macro";
import { Ban } from "lucide-react";

import Support from "@/icons/support.svg";
import UserSafety from "@/icons/safe.svg";

const GameRulesCards = {
  CHAT: {
    title: msg`Chat Rules`,
    className: "md:max-w-[610px]!",
    features: [
      { icon: UserSafety, text: msg`Safe Environment` },
      { icon: Support, text: msg`24/7 Moderation` },
      { icon: Ban, text: msg`No-Spam Policy` },
    ],
    rules: [
      msg`1. Use appropriate language and maintain respectful communication at all times.`,
      msg`2. Do not share personal information or request private details from others.`,
      msg`3. Avoid spamming, excessive caps, or flooding the chat with repeated messages.`,
      msg`4. Report any suspicious behavior or rule violations to moderators.`,
      msg`5. No harassment, spam, or offensive content.`,
      msg`6. Do not make trades outside the platform related to tips to avoid potential scams.`,
      msg`7. Begging for money will result in a mute.`,
    ],
  },
};

export { GameRulesCards };
