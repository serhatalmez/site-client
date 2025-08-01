import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import type { RefObject } from "react";
import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import { sendChatMessage } from "@/features/chat/domain";
import { EChatRoom } from "@/features/chat/types";
import { EModalType } from "@/features/modal/types";
import type { IUser } from "@/features/user/types";
import { useModal } from "@/hooks/useModal";
import Emoji from "@/icons/emoji.svg";
import ChatRules from "@/icons/rules.svg";
import SendIcon from "@/icons/send.svg";
import Tip from "@/icons/tip-rain.svg";
import { cn } from "@/lib/utils";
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
    const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

    const inputRef = useRef<HTMLTextAreaElement>(null);
    const mentionAddedRef = useRef(false);

    const chatRulesModal = useModal(EModalType.RULES_MODAL);
    const tipModal = useModal(EModalType.TIP_USER);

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

    const handleSendTipButtonClick = () => {
      if (!me) return;
      tipModal.openModal();
    };
    const placeHolderText = i18n._("chat.type.message");

    return (
      <div className="-mt-4 flex w-full flex-col gap-2">
        <div className="relative flex h-auto w-full items-center gap-1 rounded border border-dark-1 bg-dark-4 p-1 pl-4">
          <textarea
            placeholder={placeHolderText}
            className={cn(
              "relative flex size-full resize-none text-wrap bg-transparent p-0 text-sm font-medium outline-none placeholder:text-light-3",
              !me && "placeholder:text-light-5 text-light-5",
            )}
            onChange={(e) => handleInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
            ref={inputRef}
            rows={1}
            maxLength={160}
            disabled={!me}
            style={{ height: "auto", overflow: "auto" }}
          />

          <Popover>
            <PopoverTrigger
              className={cn(
                "flex !h-full items-center justify-center p-2 text-light-5",
                me && "hover:text-yellow-2 text-light-3",
              )}
              disabled={!me}
            >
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
            disabled={!me}
          >
            <SendIcon className="size-[18px]" />
          </Button>
        </div>
        <div className="flex w-full justify-between px-0.5">
          <div
            className={cn(
              "flex cursor-not-allowed items-center gap-1 text-light-5",
              me && "hover:text-light-2 cursor-pointer",
            )}
            onClick={handleSendTipButtonClick}
          >
            <Tip className="size-4" />
            <div className="text-sm font-medium">
              {" "}
              <Trans id="chat.footer.tip">Send Tip</Trans>
            </div>
          </div>

          <div
            className="flex cursor-pointer items-center gap-1 text-light-5 hover:text-light-2"
            onClick={() => chatRulesModal.openModal({ type: "CHAT" })}
          >
            <ChatRules className="size-4" />
            <div className="text-sm font-medium">
              <Trans id="chat.footer.rules">Chat Rules</Trans>
            </div>
          </div>
        </div>
      </div>
    );
  },
);

ChatInput.displayName = "ChatInput";
export default ChatInput;
