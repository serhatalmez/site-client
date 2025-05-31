import { useMutation } from "@tanstack/react-query";
import type { RefObject } from "react";
import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

import CopyableField, { IconSize } from "@/components/copyable-field";
import { sendChatMessage } from "@/features/chat/domain";
import { EChatRoom } from "@/features/chat/types";
import { EModalType } from "@/features/modal/types";
import type { IUser } from "@/features/user/types";
import { useModal } from "@/hooks/useModal";
import Emoji from "@/icons/emoji.svg";
import ChatRules from "@/icons/rules.svg";
import SendIcon from "@/icons/send.svg";
import type { IEmoji } from "@/types/emoji";

import { ChatEmoji } from "../app-chat-emoji";
import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

interface ChatInputProps {
  ref: RefObject<HTMLTextAreaElement>;
  me: IUser | null;
}

const ChatInput = forwardRef<HTMLTextAreaElement, ChatInputProps>(
  (props, ref) => {
    const inputRef = useRef<HTMLTextAreaElement>(null);
    const mentionAddedRef = useRef(false);

    const chatRulesModal = useModal(EModalType.RULES_MODAL);

    const [inputLength, setInputLength] = useState(0);

    useImperativeHandle(ref, () => inputRef.current as HTMLTextAreaElement, [
      inputRef,
    ]);

    const onSendMessage = useMutation({
      mutationFn: sendChatMessage,
      onSuccess: () => {
        if (inputRef.current) {
          mentionAddedRef.current = false; // Reset mention added state
          inputRef.current.value = "";
          inputRef.current.style.height = "auto"; // Reset height after sending
          setInputLength(0);
        }
      },
    });

    const handleInputChange = useCallback(
      (newContent: string) => {
        if (inputRef.current) {
          setInputLength(newContent.length);

          if (newContent.length > 160) {
            newContent = newContent.slice(0, 160);
          }

          inputRef.current.value = newContent;
          inputRef.current.style.height = "auto";
          inputRef.current.style.height = `${inputRef.current.scrollHeight}px`;
          setInputLength(newContent.length);
        }
      },
      [inputRef],
    );

    const handleEmojiInsert = useCallback((emoji: IEmoji) => {
      if (inputRef.current) {
        const currentContent = inputRef.current.value;
        const newContent = `${currentContent} :${emoji.key}: `;

        inputRef.current.value = newContent;
        inputRef.current.style.height = "auto";
        inputRef.current.style.height = `${inputRef.current.scrollHeight}px`;
        setInputLength(newContent.length);
      }
    }, []);

    const handleSendMessage = useCallback(() => {
      if (inputRef.current && inputRef.current.value.trim() !== "") {
        onSendMessage.mutate({
          room: EChatRoom.EN,
          message: inputRef.current.value.trim(),
        });
      }
    }, [inputRef, onSendMessage]);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (event.key === "Enter" && inputRef.current) {
        event.preventDefault();
        handleSendMessage();
      }
    };

    return (
      <div className="-mt-4 flex w-full flex-col gap-2">
        <div className="relative flex h-auto w-full items-center gap-1 rounded border border-dark-1 bg-dark-4 p-1 pl-4">
          {/* Input */}
          {/* <Input
          placeholder="Type message"
          className="flex sizso it's justyDown}
          ref={(el) => {
            setInputRef(el);
          }}
        /> */}

          <textarea
            placeholder="Type message"
            className="relative flex size-full resize-none text-wrap bg-transparent p-0 text-sm font-medium outline-none placeholder:text-light-3"
            onChange={(e) => handleInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
            ref={inputRef}
            rows={1}
            maxLength={160}
            style={{ height: "auto", overflow: "auto" }}
          />

          <Popover>
            <PopoverTrigger className="flex !h-full items-center justify-center p-2 text-light-3 hover:text-yellow-2">
              <Emoji className="size-[18px]" />
            </PopoverTrigger>
            <PopoverContent
              variant="secondary"
              className="right-2 z-[99999] mb-4 mr-5 bg-none"
            >
              <ChatEmoji insertEmoji={handleEmojiInsert} />
            </PopoverContent>
          </Popover>
          <Button
            variant={"secondary"}
            className="!h-full min-w-[34px] p-2"
            onClick={handleSendMessage}
          >
            <SendIcon className="size-[18px]" />
          </Button>
        </div>
        <div className="flex w-full justify-between">
          <div className="text-sm font-medium text-light-5">
            {props.me && (
              <CopyableField
                customString={`${process.env.NEXT_PUBLIC_APP_URL}/?tip=${props.me.username || props.me.id}`}
                label="Steam ID"
                iconSize={IconSize.SMALL}
                text={`Profile URL`}
              />
            )}
          </div>

          <div
            className="flex cursor-pointer items-center gap-1 text-light-5 hover:text-light-2"
            onClick={() => chatRulesModal.openModal({ type: "CHAT" })}
          >
            <ChatRules className="size-4" />
            <div className="text-sm font-medium">Chat Rules</div>
          </div>
        </div>
      </div>
    );
  },
);

ChatInput.displayName = "ChatInput";
export default ChatInput;
