import Image from "next/image";
import React, { useCallback, useMemo } from "react";
import { twMerge } from "tailwind-merge";

import { ChatBattles } from "@/components/chat/app-chat-battles";
import { emojis } from "@/constants/emojis";
import type { IChatMessage } from "@/features/chat/types";
import { EMessageType } from "@/features/chat/types";

const emojiMap = new Map(emojis.map((emoji) => [emoji.key, emoji.path]));

interface MessageContentProps {
  message: IChatMessage;
  readerName?: string;
}

const MessageContent: React.FC<MessageContentProps> = React.memo(
  ({ message, readerName }) => {
    const parseMessageWithEmojisAndMentions = useCallback(
      (message: IChatMessage, readerName?: string) => {
        if (message.type !== EMessageType.USER) return null;

        const content = message.message || "";

        // First split by emojis to handle them separately
        const parts = content.split(/(:\w+:)/g);

        return parts.map((part, index) => {
          // Handle emojis
          const emojiMatch = part.match(/:(\w+):/);
          if (emojiMatch) {
            const emojiKey = emojiMatch[1];
            const emojiPath = emojiMap.get(emojiKey);

            if (emojiPath) {
              return (
                <Image
                  key={index}
                  src={`https://cdn.csgold.bet/assets/img/app/sidebar/chat/emojis/${emojiPath}`}
                  alt={emojiKey}
                  width="24"
                  height="24"
                  className="inline-block"
                />
              );
            }
          }

          // Handle battle links
          if (part.includes("/battles/")) {
            const battleId = part.split("/battles/")[1];
            if (battleId) {
              return <ChatBattles key={index} battleId={battleId} />;
            }
          }

          // Handle @ mentions
          if (part && readerName) {
            // Look for @username pattern
            const regex = new RegExp(`(@${readerName})`, "gi");
            const textParts = part.split(regex);

            return (
              <span key={index} className="pl-1">
                {textParts.map((textPart, textIndex) =>
                  textPart.toLowerCase() === `@${readerName}`.toLowerCase() ? (
                    <span key={textIndex} className="text-gold-main">
                      {textPart}
                    </span>
                  ) : (
                    textPart
                  ),
                )}
              </span>
            );
          }

          return (
            part && (
              <span key={index} className="pl-1">
                {part}
              </span>
            )
          );
        });
      },
      [],
    );

    const messageContent = useMemo(
      () => parseMessageWithEmojisAndMentions(message, readerName),
      [message, parseMessageWithEmojisAndMentions, readerName],
    );

    const contentClassNames = twMerge(
      "flex max-w-[247px] flex-wrap pt-2 text-sm text-white/80",
      message.type === EMessageType.RAIN && "!p-0 !w-full !max-w-full",
      message.type === EMessageType.BIG_WIN && "!p-0 !w-full !max-w-full",
    );

    return (
      <div className={contentClassNames}>
        <div className="w-full whitespace-pre-wrap break-words">
          {messageContent}
        </div>
      </div>
    );
  },
);

MessageContent.displayName = "MessageContent";

export { MessageContent };
