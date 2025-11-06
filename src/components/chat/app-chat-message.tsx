import { PopoverTrigger } from "@radix-ui/react-popover";
import { AtSign, Trash } from "lucide-react";
import React, { useMemo } from "react";
import toast from "react-hot-toast";
import { twMerge } from "tailwind-merge";

import { ChatRainTipMessage } from "@/components/chat/app-chat-rain-tip";
import { ChatUserWon } from "@/components/chat/app-chat-user-won";
import { MessageContent } from "@/components/chat/MessageContent";
import DisplayUser from "@/components/display-user";
import { useAppStore } from "@/features/app/store";
import { hideChatMessage } from "@/features/chat/domain";
import type { IChatMessage } from "@/features/chat/types";
import { EMessageType } from "@/features/chat/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import User from "@/icons/user.svg";
import { cn } from "@/lib/utils";

import { Button } from "../ui/button";
import { Popover, PopoverContent } from "../ui/popover";
import { ChatEmbeddedBattle } from "./app-chat-embedded-battle";

interface ChatMessageProps {
  message: IChatMessage;
  currentUserId: string;
  onMention: (username: string) => void;
}

const ChatMessage: React.FC<ChatMessageProps> = React.memo(
  ({ message, currentUserId, onMention }) => {
    const userProfileModal = useModal(EModalType.OTHER_PROFILE);

    const { me } = useAppStore();

    const handleMessageClick = () => {
      onMention(message.user?.username || "");
    };

    const isCurrentUser = useMemo(
      () =>
        message.type === EMessageType.USER &&
        message.user?.id === currentUserId,
      [message.type, message.user?.id, currentUserId],
    );

    const messageClassNames = twMerge(
      `relative flex w-full cursor-pointer transition-all duration-300 ease-in-out`,
      message.type === EMessageType.RAIN && "!p-0",
      message.type === EMessageType.BIG_WIN && "!p-0",
    );

    const isMessageUserOrSystem = useMemo(() => {
      return (
        message.type === EMessageType.USER ||
        message.type === EMessageType.SYSTEM
      );
    }, [message.type]);

    const isThereMessage = useMemo(() => {
      return (
        message &&
        message.user?.username &&
        message.type === EMessageType.USER &&
        message.message
      );
    }, [message]);

    return (
      <Popover>
        <PopoverTrigger className={messageClassNames}>
          <div
            className={
              "break-word relative size-full grow whitespace-pre-wrap break-all"
            }
          >
            {isMessageUserOrSystem && (
              <div
                className={cn(
                  "mr-2 flex items-center gap-2 text-xs",
                  isThereMessage && "float-left",
                )}
              >
                {message.type !== EMessageType.USER && (
                  <span className="text-4xl text-red-500">
                    <i className="fas fa-exclamation-circle" />
                  </span>
                )}

                {message.type === EMessageType.USER && (
                  <DisplayUser
                    user={message.user}
                    avatarSize={24}
                    truncateAt={176}
                  />
                )}
              </div>
            )}

            {isThereMessage && (
              <MessageContent
                message={message}
                readerName={me?.username || ""}
              />
            )}

            {!isCurrentUser && message.type === EMessageType.USER && (
              <PopoverContent
                className="flex w-fit flex-row rounded border border-light-5 bg-dark-1 p-1"
                variant="ghost"
              >
                <Button
                  onClick={() =>
                    userProfileModal.openModal({
                      userId: message.user.id,
                    })
                  }
                  variant="secondary"
                  size={"icon"}
                  className="text-light-3 hover:text-light-2"
                >
                  <User size={18} />
                </Button>
                <Button
                  onClick={handleMessageClick}
                  variant="secondary"
                  className="text-light-3 hover:text-light-2"
                  size={"icon"}
                >
                  <AtSign size={18} />
                </Button>
                {(me?.role === "OWNER" ||
                  me?.role === "ADMINISTRATOR" ||
                  me?.role === "MODERATOR") && (
                  <Button
                    onClick={async () => {
                      await hideChatMessage(message.id);
                      toast.success(
                        "Message hidden successfully, just refresh!",
                      );
                    }}
                    variant="secondary"
                    className="text-light-3 hover:text-light-2"
                    size={"icon"}
                  >
                    <Trash size={18} />
                  </Button>
                )}
              </PopoverContent>
            )}

            {message.type === EMessageType.RAIN &&
              message.additionalData.type === "RAIN" &&
              message.additionalData.tip && (
                <ChatRainTipMessage
                  user={message.additionalData.user}
                  prize={message.additionalData.amount}
                />
              )}

            {message.type === EMessageType.BIG_WIN &&
              message.additionalData.type === "BIG_WIN" && (
                <ChatUserWon
                  users={message.additionalData.users}
                  game={message.additionalData.game.type}
                  prize={message.additionalData.prize}
                />
              )}

            {message.type === EMessageType.USER &&
              message.additionalData?.type === "EMBEDDED_BATTLE" && (
                <ChatEmbeddedBattle
                  url={`https://csgold.gg/battles/${message.additionalData.battleData.battleID}`}
                  summary={{
                    userMode: message.additionalData.battleData.userMode,
                    gameMode: message.additionalData.battleData.gameMode,
                    joinCost: message.additionalData.battleData.joinCost,
                  }}
                />
              )}
          </div>
        </PopoverTrigger>
      </Popover>
    );
  },
);

ChatMessage.displayName = "ChatMessage";

export { ChatMessage };
