import Image from "next/image";
import React, { useState } from "react";
import { twMerge } from "tailwind-merge";

import { LevelArea } from "@/components/LevelArea";
import { emojis } from "@/constants/emojis";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import type { IChatMessage } from "@/features/chat/types";
import { EMessageType } from "@/features/chat/types";
import type { IMinUser } from "@/features/user/types";

interface ChatMessageProps {
  message: IChatMessage;
  currentUserId: string;
}

const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  currentUserId,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const isCurrentUser = message.user?.id === currentUserId;

  const handleUserClick = (e: React.MouseEvent) => {
    if (isCurrentUser) return;
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  const handleOptionClick = (option: string) => {
    switch (option) {
      case "Block":
        toggleModal(EModalType.BLOCK_USER, "open", {
          user: message.user as IMinUser,
        });
        break;
      case "Tip":
        toggleModal(EModalType.TIP_USER, "open", {
          user: message.user as IMinUser,
        });
        break;
      default:
        break;
    }
    setIsExpanded(false);
  };

  const { toggleModal } = useModalContext();

  const messageWithEmojis = message.message
  // First normalize all whitespace to single spaces
  .replace(/\s+/g, ' ')
  // Trim any leading/trailing spaces
  .trim()
  // Then handle emoji replacement
  .replace(
    /:(\w+):/g,
    (match: string, emojiKey: string) => {
      const emoji = emojis.find((e) => e.key === emojiKey);
      if (!emoji) return match;
      return `<img src="/assets/img/app/sidebar/chat/emojis/${emoji.path}" alt="${emojiKey}" width="24" height="24" />`;
    },
  );

  return (
    <div
      className={twMerge(
        `flex w-full cursor-pointer border-b border-b-gray-1a px-4 py-4 transition-all duration-300 ease-in-out ${
          isExpanded ? "bg-opacity-10" : ""
        }`,
        message.type === EMessageType.SYSTEM && "flex flex-col flex-wrap gap-1 px-4 text-sm border border-dashed border-primary bg-gold-stripe-announcement rounded"
      )}
      onClick={handleUserClick}
    >
      <div className="grow">
        <div className="flex items-center gap-2 text-xs">
          {message.type === EMessageType.SYSTEM ? (
            <span className="text-4xl text-red-500">
              <i className="fas fa-exclamation-circle" />
            </span>
          ) : (
            <Image
              src={
                message.user?.avatar ||
                "/assets/img/app/sidebar/chat/avatar.png"
              }
              alt="User Avatar"
              width={32}
              height={32}
              className={twMerge(
                "rounded-full",
                message.user?.id === currentUserId
                  ? "border border-gold-main"
                  : "",
              )}
            />
          )}
          {message.type === EMessageType.USER && message.user && (
            <>
              <span className="mr-1 text-xs font-bold tracking-wider text-white">
                {message.user.displayName.toUpperCase()}
              </span>
              <LevelArea level={message.user.currentLevel.Level} />
            </>
          )}
        </div>
        {
          message.type === EMessageType.SYSTEM ? (
          <div className="flex flex-col gap-1 px-2 pt-2 gold-stripe min-h-[50px]">
            <span className="font-bold uppercase text-white/40">
              Announcement
            </span>
            <div
              className="flex flex-wrap break-words gap-x-2"
              dangerouslySetInnerHTML={{ __html: messageWithEmojis }}
            />
          </div>
          ) : (
            <div className="flex flex-wrap px-2 pt-2 text-sm text-white/80 max-w-[247px]">
              <div
                className="w-full break-words whitespace-pre-wrap [&>img]:inline-block"
                dangerouslySetInnerHTML={{ __html: messageWithEmojis }}
              />
            </div>
          )
        }
        {isExpanded && message.type === EMessageType.USER && (
          <div className="flex flex-col items-start">
            {["Block", "Tip"].map((option) => (
              <button
                key={option}
                className="text-xs text-gray-400 transition-colors duration-200 hover:text-red-500"
                onClick={() => handleOptionClick(option)}
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export { ChatMessage };
