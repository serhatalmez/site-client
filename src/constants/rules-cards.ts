import { Ban } from "lucide-react";

import Support from "@/icons/support.svg";
import UserSafety from "@/icons/user-safety.svg";
const GameRulesCards = {
  CHAT: {
    title: "Chat Rules",
    className: "md:!max-w-[574px]",
    features: [
      { icon: UserSafety, text: "Safe Environment" },
      { icon: Support, text: "24/7 Moderation" },
      { icon: Ban, text: "No-Spam Policy" },
    ],
    rules: [
      "1. Use appropriate language and maintain respectful communication at all times.",
      "2. Do not share personal information or request private details from others.",
      "3. Avoid spamming, excessive caps, or flooding the chat with repeated messages.",
      "4. Report any suspicious behavior or rule violations to moderators.",
      "5. No harassment, spam, or offensive content.",
      "6. Do not make trades outside the platform related to tips to avoid potential scams.",
    ],
  },
};

export { GameRulesCards };
