import { PopoverTrigger } from "@radix-ui/react-popover";
import { useMutation } from "@tanstack/react-query";
import { useCallback, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import { sendChatMessage } from "@/features/chat/domain";
import { EChatRoom } from "@/features/chat/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Emoji from "@/icons/emoji.svg";
import ChatRules from "@/icons/rules.svg";
import SendIcon from "@/icons/send.svg";
import TipRain from "@/icons/tip-rain.svg";
import type { IEmoji } from "@/types/emoji";

import { ChatEmoji } from "../app-chat-emoji";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Popover, PopoverContent } from "../ui/popover";
export default function ChatInput() {
  const mentionAddedRef = useRef(false);
  const tipModal = useModal(EModalType.TIP);
  const chatRulesModal = useModal(EModalType.RULES_MODAL);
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
    <>
      <div className="flex w-full flex-col items-center gap-2">
        <div className="relative flex w-full items-center gap-1 rounded-lg border border-dark-1 bg-dark-4 p-1 pl-4">
          {/* Input */}
          <Input
            placeholder="Type something..."
            className="flex size-full text-wrap p-0 font-semibold placeholder:text-light-3"
            value={inputContent}
            variant={"transparent"}
            onChange={(e) => handleInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          <Popover>
            <PopoverTrigger className="flex items-center justify-center p-2 text-light-3 hover:text-yellow-2">
              <Emoji className="size-5" />
            </PopoverTrigger>
            <PopoverContent
              variant="secondary"
              className="right-2 z-[100] mb-4 mr-5 bg-none"
            >
              <ChatEmoji insertEmoji={handleEmojiInsert} />
            </PopoverContent>
          </Popover>
          <Button
            variant={"secondary"}
            size={"icon"}
            className="px-4"
            onClick={() => {
              if (inputContent.trim()) {
                onSendMessage.mutate({
                  room: EChatRoom.EN,
                  message: inputContent,
                });
                mentionAddedRef.current = false;
              }
            }}
          >
            <SendIcon />
          </Button>
        </div>
        <div className="flex w-full justify-between">
          {/* <div className="text-sm font-semibold text-light-4">
            <p>{inputContent.length}/160</p>
          </div> */}
          <div
            className="flex cursor-pointer items-center gap-1 text-light-4 hover:text-light-2"
            onClick={() => tipModal.openModal()}
          >
            <TipRain />
            <div className="text-sm font-semibold">Send Tip</div>
          </div>
          <div
            className="flex cursor-pointer items-center gap-1 text-light-4 hover:text-light-2"
            onClick={() => chatRulesModal.openModal({ type: "CHAT" })}
          >
            <ChatRules className="size-4" />
            <div className="text-sm font-semibold">Chat Rules</div>
          </div>
        </div>
      </div>
    </>
  );
}
