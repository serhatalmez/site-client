import Image from "next/image";
import React, { useCallback, useMemo } from "react";

import { emojis } from "@/features/chat/constants/emojis";
import type { IChatMessage } from "@/features/chat/types";
import { EMessageType } from "@/features/chat/types";
import { cn } from "@/lib/utils";
import { getSiteTheme } from "@/utils/get-theme";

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

          // Handle @ mentions
          if (part && readerName) {
            // Look for @username pattern
            const escapedReaderName = readerName.replace(
              /[.*+?^${}()|[\]\\]/g,
              "\\$&",
            );
            const regex = new RegExp(`(@${escapedReaderName})`, "gi");
            const textParts = part.split(regex);

            return (
              <span key={index}>
                {textParts.map((textPart, textIndex) =>
                  textPart.toLowerCase() === `@${readerName}`.toLowerCase() ? (
                    <span key={textIndex} className="text-yellow-2">
                      {textPart}
                    </span>
                  ) : (
                    textPart
                  ),
                )}
              </span>
            );
          }

          return part && <span key={index}>{part}</span>;
        });
      },
      [],
    );

    // Check if message contains a mention of the reader
    const containsMention = useMemo(() => {
      if (!readerName || message.type !== EMessageType.USER) return false;
      const content = message.message || "";
      const escapedReaderName = readerName.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&",
      );
      const regex = new RegExp(`@${escapedReaderName}`, "gi");
      return regex.test(content);
    }, [message, readerName]);

    const messageContent = useMemo(
      () => parseMessageWithEmojisAndMentions(message, readerName),
      [message, parseMessageWithEmojisAndMentions, readerName],
    );

    const currentTheme = getSiteTheme();

    return (
      <div
        className={cn(
          "w-full text-left text-sm font-medium leading-6 text-chat-messageColor bg-chat-messageBackground",
          containsMention
            ? "bg-gradient-to-r from-yellow-2/10 to-yellow-2/0"
            : "",
          currentTheme.sidebarTheme === "themeB" && "p-2 !font-normal",
        )}
        style={{
          wordBreak: "break-word",
        }}
      >
        {messageContent}
      </div>
    );
  },
);

MessageContent.displayName = "MessageContent";

export { MessageContent };

