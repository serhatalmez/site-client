import { PopoverTrigger } from "@radix-ui/react-popover";
import { useMutation } from "@tanstack/react-query";
import { useCallback, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { sendChatMessage } from "@/features/chat/domain";
import { EChatRoom } from "@/features/chat/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import type { IEmoji } from "@/types/emoji";

import { ChatEmoji } from "../app-chat-emoji";
import { Button } from "../ui/button";
import { Popover, PopoverContent } from "../ui/popover";

export default function ChatInput() {
  const mentionAddedRef = useRef(false);
  const tipModal = useModal(EModalType.TIP);
  const chatRulesModal = useModal(EModalType.INFO_MODAL);
  const [isEmojisOpen, setIsEmojisOpen] = useState(false);
  const [isOptionsOpen, setIsOptionsOpen] = useState(false);
  const [inputContent, setInputContent] = useState("");

  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const onSendMessage = useMutation({
    mutationFn: sendChatMessage,
    onSuccess: () => {
      setInputContent("");
    },
  });

  const handleInputChange = useCallback((newContent: string) => {
    setInputContent(newContent);
  }, []);

  const handleOptionsToggle = () => {
    setIsOptionsOpen(!isOptionsOpen);
    setIsEmojisOpen(false);
  };

  const handleToggleEmojis = () => {
    setIsEmojisOpen(!isEmojisOpen);
    setIsOptionsOpen(false);
  };

  const handleEmojiInsert = useCallback((emoji: IEmoji) => {
    setInputContent((prevContent) => `${prevContent} :${emoji.key}: `);
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && inputContent.trim()) {
      event.preventDefault();
      onSendMessage.mutate({
        room: EChatRoom.EN,
        message: inputContent,
      });
      mentionAddedRef.current = false;
    }
  };

  return (
    <div className="relative flex w-full items-center gap-1">
      {/* Input */}
      <input
        placeholder="Type something..."
        className="flex size-full h-10 resize-none rounded-md bg-gray-main px-2 text-sm text-white placeholder:text-foreground"
        value={inputContent}
        onChange={(e) => handleInputChange(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      {/* Emoji's */}
      <Popover>
        <PopoverTrigger className="size-8 rounded bg-gray-secondary p-2 text-foreground shadow-gray hover:bg-[#1e212b] hover:fill-gold-main hover:text-gold-main active:shadow-gray-reverse">
          <Icons.Emoji />
        </PopoverTrigger>
        <PopoverContent variant="secondary" className="z-[100]">
          <ChatEmoji insertEmoji={handleEmojiInsert} />
        </PopoverContent>
      </Popover>

      {/* Options */}
      <Popover>
        <PopoverTrigger className="size-8 rounded bg-gray-secondary p-2 text-foreground shadow-gray hover:bg-[#1e212b] hover:fill-gold-main hover:text-gold-main active:shadow-gray-reverse">
          <Icons.ThreeDots />
        </PopoverTrigger>
        <PopoverContent variant="secondary" className="z-[100]">
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => tipModal.openModal()}
          >
            <Icons.TipRain />
            Send a tip
          </Button>
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => chatRulesModal.openModal({ type: "CHAT" })}
          >
            <Icons.ChatRules /> Chat rules
          </Button>
        </PopoverContent>
      </Popover>
    </div>
  );
}
