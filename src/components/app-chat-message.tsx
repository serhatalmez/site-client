import { AtSign, VolumeOff } from "lucide-react";
import React, { useCallback, useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";

import { ChatRainTipMessage } from "@/components/chat/app-chat-rain-tip";
import { ChatUserWon } from "@/components/chat/app-chat-user-won";
import { ChatRainMessage } from "@/components/chat/app-rain-message";
import { MessageContent } from "@/components/chat/MessageContent";
import { SystemMessage } from "@/components/chat/SystemMessage";
import DisplayUser from "@/components/display-user";
import { useAppStore } from "@/features/app/store";
import type { IChatMessage } from "@/features/chat/types";
import { EMessageType } from "@/features/chat/types";
import { EModalType } from "@/features/modal/types";
import { EUserRoles } from "@/features/user/types";
import { useModal } from "@/hooks/useModal";

import { ChatBigGame } from "./chat/app-chat-big-game";
import { Button } from "./ui/button";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";

interface ChatMessageProps {
  message: IChatMessage;
  currentUserId: string;
  onMention: (username: string) => void;
}

const ChatMessage: React.FC<ChatMessageProps> = React.memo(
  ({ message, currentUserId, onMention }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const userProfileModal = useModal(EModalType.OTHER_PROFILE);
    const muteModal = useModal(EModalType.MUTE_USER);
    const { me } = useAppStore();
    const handleMessageClick = () => {
      onMention(message.user?.displayName || "");
    };

    const isCurrentUser = useMemo(
      () =>
        message.type === EMessageType.USER &&
        message.user?.id === currentUserId,
      [message.type, message.user?.id, currentUserId],
    );

    const handleUserClick = useCallback(
      (e: React.MouseEvent) => {
        if (isCurrentUser) return;
        e.stopPropagation();
        setIsExpanded((prev) => !prev);
      },
      [isCurrentUser],
    );

    const messageClassNames = twMerge(
      `relative flex w-full cursor-pointer transition-all duration-300 ease-in-out ${
        isExpanded ? "bg-opacity-10" : ""
      }`,
      message.type === EMessageType.SYSTEM &&
        "flex flex-col flex-wrap gap-1 rounded border border-dashed border-primary bg-gold-stripe-announcement text-sm",
      message.type === EMessageType.RAIN && "!p-0",
      message.type === EMessageType.BIG_WIN && "!p-0",
      message.type === EMessageType.BIG_GAME && "!p-0",
    );

    const isMessageUserOrSystem = useMemo(() => {
      return (
        message.type === EMessageType.USER ||
        message.type === EMessageType.SYSTEM
      );
    }, [message.type]);

    return (
      <div className={messageClassNames} onClick={handleUserClick}>
        <div className="relative grow">
          {isMessageUserOrSystem && (
            <div className="flex items-center gap-2 text-xs">
              {message.type !== EMessageType.USER && (
                <span className="text-4xl text-red-500">
                  <i className="fas fa-exclamation-circle" />
                </span>
              )}

              {message.type === EMessageType.USER && (
                <DisplayUser
                  user={message.user}
                  truncateAt={176}
                  levelSize="sm"
                  onClick={() =>
                    userProfileModal.openModal({ userId: message.user.id })
                  }
                />
              )}
            </div>
          )}
          <Popover>
            {message && message.user?.displayName && (
              <PopoverTrigger>
                <MessageContent
                  message={message}
                  readerName={message.user?.displayName || ""}
                />
              </PopoverTrigger>
            )}

            {!isCurrentUser && message.type === EMessageType.USER && (
              <PopoverContent
                className="flex min-w-28 flex-col p-0"
                variant="ghost"
              >
                <PopoverClose>
                  <Button
                    onClick={handleMessageClick}
                    variant="ghost"
                    className="w-full text-gray-300"
                  >
                    <div className="flex w-full items-center">
                      <span className="w-8">
                        <AtSign size={16} />
                      </span>
                      Mention
                    </div>
                  </Button>
                </PopoverClose>
                {me?.role === EUserRoles.ADMINISTRATOR && (
                  <PopoverClose>
                    <Button
                      onClick={() =>
                        muteModal.openModal({ userId: message.user.id })
                      }
                      variant="ghost"
                      className="w-full  text-gray-300"
                    >
                      <div className="flex w-full items-center">
                        <span className="w-8">
                          <VolumeOff size={16} />
                        </span>
                        Mute
                      </div>
                    </Button>
                  </PopoverClose>
                )}
              </PopoverContent>
            )}
          </Popover>
          <SystemMessage message={message} />

          {message.type === EMessageType.RAIN &&
            message.additionalData.type === "RAIN" &&
            (message.additionalData.tip ? (
              <ChatRainTipMessage
                user={message.additionalData.user}
                prize={message.additionalData.amount}
              />
            ) : (
              <ChatRainMessage
                participants={message.additionalData.participants}
                prize={message.additionalData.prize}
              />
            ))}

          {message.type === EMessageType.BIG_WIN &&
            message.additionalData.type === "BIG_WIN" && (
              <ChatUserWon
                users={message.additionalData.users}
                game={message.additionalData.game.type}
                prize={message.additionalData.prize}
              />
            )}
          {message.type === EMessageType.BIG_GAME &&
            message.additionalData.type === "BIG_GAME" && (
              <ChatBigGame
                user={message.additionalData.user}
                game={message.additionalData.gameType}
              />
            )}
        </div>
      </div>
    );
  },
);

ChatMessage.displayName = "ChatMessage";

export { ChatMessage };
