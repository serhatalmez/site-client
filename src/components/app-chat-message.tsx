import { motion } from "framer-motion";
import Image from "next/image";
import React, { useState } from "react";
import { twMerge } from "tailwind-merge";

import { ChatBattles } from "@/components/app-chat-battles";
// import { Button } from "@/components/Button";
import { LevelArea } from "@/components/level-area";
import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { emojis } from "@/constants/emojis";
import { Icons } from "@/constants/icons";
import { useChatContext } from "@/contexts/ChatContext/ChatContext";
import type { IChatMessage } from "@/features/chat/types";
import { EMessageType } from "@/features/chat/types";

import { ChatUserWon } from "./app-chat-user-won";
import { ChatRainMessage } from "./app-rain-message";

interface ChatMessageProps {
  message: IChatMessage;
  currentUserId: string;
}

const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  currentUserId,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isTipOpen, setIsTipOpen] = useState<boolean>(false);
  const [tipAmount, setTipAmount] = useState<number>(0);
  const { onTipUser } = useChatContext();

  const isCurrentUser = message.user?.id === currentUserId;

  const handleUserClick = (e: React.MouseEvent) => {
    if (isCurrentUser) return;
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  const handleOptionClick = (option: string) => {
    switch (option) {
      case "Block":
        // toggleModal(EModalType.BLOCK_USER, "open", {
        //   user: message.user as IMinUser,
        // });
        break;
      case "Tip":
        // toggleModal(EModalType.TIP_USER, "open", {
        //   user: message.user as IMinUser,
        // });
        setIsTipOpen(true);
        break;
      default:
        break;
    }
    setIsExpanded(false);
  };

  const submitTip = () => {
    // const { user } = message;
    // if (!user) return;
    // const amount = Number(tipAmount);
    // if (amount <= 0) return;
    // dispatch(tipUser({ userId: user.id, amount }));
    // setTipAmount("");
    // setIsTipOpen(false
    onTipUser(tipAmount, message.user.id);
    setIsTipOpen(false);
  };

  const allowedEmojis = emojis.map((emoji) => emoji.key);

  const parseMessageWithEmojis = (message: IChatMessage) => {
    const content = message.message || "";
    const parts = content.split(/(:\w+:)/g);
    if (message.type === EMessageType.RAIN) {
      return (
        <ChatRainMessage
          participants={message.additionalData[0].participants || 0}
          prize={message.additionalData[0].prize || 0}
        />
      );
    }

    if (message.type === EMessageType.USER_WON) {
      return (
        <ChatUserWon
          user={message.user}
          game={message.additionalData[0].game || ""}
          prize={message.additionalData[0].prize || 0}
        />
      );
    }

    return parts.map((part, index) => {
      const match = part.match(/:(\w+):/);

      if (match) {
        const emojiKey = match[1];
        if (allowedEmojis.includes(emojiKey)) {
          return (
            <Image
              key={index}
              src={`/assets/img/app/sidebar/chat/emojis/${emojis.find((e) => e.key === emojiKey)?.path}`}
              alt={emojiKey}
              width="24"
              height="24"
              className="inline-block"
            />
          );
        }
      }

      if (part.includes("/battles/")) {
        // find battle id
        const battleId = part.split("/battles/")[1];
        if (battleId) {
          return <ChatBattles key={index} battleId={battleId} />;
        }
      }

      return (
        <span key={index} className="pl-1">
          {part}
        </span>
      );
    });
  };

  return (
    <div
      className={twMerge(
        `relative flex w-full cursor-pointer border-b border-b-gray-1a px-4 py-4 transition-all duration-300 ease-in-out ${
          isExpanded ? "bg-opacity-10" : ""
        }`,
        message.type === EMessageType.SYSTEM &&
          "flex flex-col flex-wrap gap-1 rounded border border-dashed border-primary bg-gold-stripe-announcement px-4 text-sm",
        message.type === EMessageType.RAIN && "!p-0",
        message.type === EMessageType.USER_WON && "!p-0",
      )}
      onClick={handleUserClick}
    >
      <div className="relative grow">
        <div className="flex items-center gap-2 text-xs">
          {message.type !== EMessageType.USER ? (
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
                "rounded-md",
                message.user?.id === currentUserId
                  ? "border border-gold-main"
                  : "",
              )}
            />
          )}
          {message.type === EMessageType.USER && message.user && (
            <>
              <span className="mr-1 text-xs font-bold tracking-wider text-white">
                {message.user?.displayName?.toUpperCase()}
              </span>
              <LevelArea
                level={message.user.currentLevel.Level}
                rank={message.user.currentLevel.Tier}
                role={message.user.role}
                useRank
              />
            </>
          )}
        </div>
        {message.type === EMessageType.SYSTEM ? (
          <div className="gold-stripe flex min-h-[50px] flex-col gap-1 px-2 pt-2">
            <span className="font-bold uppercase text-white/40">
              Announcement
            </span>
            <div className="flex flex-wrap gap-x-2 break-words">
              {parseMessageWithEmojis(message)}
            </div>
          </div>
        ) : (
          <div
            className={twMerge(
              "flex max-w-[247px] flex-wrap pt-2 text-sm text-white/80",
              message.type === EMessageType.RAIN && "!p-0 !w-full !max-w-full",
              message.type === EMessageType.USER_WON &&
                "!p-0 !w-full !max-w-full",
            )}
          >
            <div className="w-full whitespace-pre-wrap break-words">
              {parseMessageWithEmojis(message)}
            </div>
          </div>
        )}
        {isExpanded && message.type === EMessageType.USER && (
          <motion.div className="absolute -bottom-24 left-0 z-10 flex h-24 w-full flex-col items-start gap-1 rounded-md border border-gray-main bg-gray-main p-2">
            {["Block", "Tip"].map((option) => (
              <button
                key={option}
                className="text-md text-gray-400 transition-colors duration-200 hover:text-red-500"
                onClick={() => handleOptionClick(option)}
              >
                {option}
              </button>
            ))}
          </motion.div>
        )}
        <Modal
          isOpen={isTipOpen}
          onClose={() => setIsTipOpen(false)}
          title={`Tip: ${message.user?.displayName}`}
          className="!max-w-[512px]"
        >
          <div className="flex w-full flex-col gap-4 p-4">
            <div className="flex h-12 items-center rounded-md border border-white/10 p-1">
              <Icons.Coin className="size-8 text-gold-main" />
              <Input
                type="number"
                variant={"transparent"}
                placeholder="Enter tip amount"
                className="h-12"
                value={tipAmount}
                onChange={(e) => setTipAmount(Number(e.target.value))}
              />
            </div>
            <Button className="font-semibold uppercase" onClick={submitTip}>
              Confirm
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export { ChatMessage };
