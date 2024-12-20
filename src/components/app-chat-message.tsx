import React, { useCallback, useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";

import { ChatRainTipMessage } from "@/components/chat/app-chat-rain-tip";
import { ChatUserWon } from "@/components/chat/app-chat-user-won";
import { ChatRainMessage } from "@/components/chat/app-rain-message";
import { MessageContent } from "@/components/chat/MessageContent";
import { SystemMessage } from "@/components/chat/SystemMessage";
import { UserOptions } from "@/components/chat/UserOptions";
import DisplayUser from "@/components/display-user";
import { TipModal } from "@/components/modals/TipModal";
import { useChatContext } from "@/contexts/ChatContext/ChatContext";
import type { IChatMessage } from "@/features/chat/types";
import { EMessageType } from "@/features/chat/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

interface ChatMessageProps {
  message: IChatMessage;
  currentUserId: string;
}

const ChatMessage: React.FC<ChatMessageProps> = React.memo(
  ({ message, currentUserId }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isTipOpen, setIsTipOpen] = useState<boolean>(false);
    const { onTipUser } = useChatContext();
    const userProfileModal = useModal(EModalType.OTHER_PROFILE);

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

    const handleOptionClick = useCallback((option: string) => {
      switch (option) {
        case "Tip":
          setIsTipOpen(true);
          break;
      }
      setIsExpanded(false);
    }, []);

    const handleTipSubmit = useCallback(
      (amount: number) => {
        if (message.type === EMessageType.USER) {
          onTipUser(amount, message.user.id);
          setIsTipOpen(false);
        }
      },
      [message.type, message.user?.id, onTipUser],
    );

    const messageClassNames = twMerge(
      `relative flex w-full cursor-pointer border-b border-b-gray-b px-4 py-4 transition-all duration-300 ease-in-out ${
        isExpanded ? "bg-opacity-10" : ""
      }`,
      message.type === EMessageType.SYSTEM &&
        "flex flex-col flex-wrap gap-1 rounded border border-dashed border-primary bg-gold-stripe-announcement px-4 text-sm",
      message.type === EMessageType.RAIN && "!p-0",
      message.type === EMessageType.BIG_WIN && "!p-0",
    );

    if (message.type === EMessageType.BIG_GAME) {
      return null;
    }

    return (
      <div className={messageClassNames} onClick={handleUserClick}>
        <div className="relative grow">
          <div className="flex items-center gap-2 text-xs">
            {message.type !== EMessageType.USER && (
              <span className="text-4xl text-red-500">
                <i className="fas fa-exclamation-circle" />
              </span>
            )}

            {message.type === EMessageType.USER && (
              <DisplayUser
                user={message.user}
                onClick={() =>
                  userProfileModal.openModal({ userId: message.user.id })
                }
              />
            )}
          </div>

          <MessageContent message={message} />

          {message.type === EMessageType.USER && (
            <UserOptions
              isExpanded={isExpanded}
              onOptionClick={handleOptionClick}
            />
          )}

          <TipModal
            isOpen={isTipOpen}
            onClose={() => setIsTipOpen(false)}
            onSubmit={handleTipSubmit}
            userName={
              message.type === EMessageType.USER
                ? message.user?.displayName
                : undefined
            }
          />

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

          {/* {message.type === EMessageType.BIG_GAME &&
            message.additionalData.type === "BIG_GAME" && <div>Big game</div>} */}
        </div>
      </div>
    );
  },
);

ChatMessage.displayName = "ChatMessage";

export { ChatMessage };
