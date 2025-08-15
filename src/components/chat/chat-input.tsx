import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import type { RefObject } from "react";
import {
  forwardRef,
  useCallback,
  useEffect,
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

import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { ChatEmoji } from "./app-chat-emoji";
import { ChatInputBattleBadge } from "./chat-input-battle-badge";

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
    const [inputValue, setInputValue] = useState("");
    const [hasUrl, setHasUrl] = useState(false);
    const [embedUrl, setEmbedUrl] = useState<string | null>(null);
    const [embedError, setEmbedError] = useState(false);

    const BATTLE_URL_REGEX = /https:\/\/csgold\.gg\/battles\/([A-Za-z0-9-]+)/g;

    useImperativeHandle(ref, () => inputRef.current as HTMLTextAreaElement, [
      inputRef,
    ]);

    useEffect(() => {
      const matches = inputValue.match(BATTLE_URL_REGEX);
      const has = !!matches && matches.length > 0;
      setHasUrl(has);
      setEmbedUrl(has ? matches![0] : null);
      setEmbedError(false);
    }, [inputValue]);

    const onSendMessage = useMutation({
      mutationFn: async ({
        room,
        message,
      }: {
        room: EChatRoom;
        message: string;
      }) => {
        await sendChatMessage({ room, message });
      },
      onSuccess: () => {
        if (inputRef.current) {
          inputRef.current.value = "";
          inputRef.current.style.height = "auto";
        }
        setInputLength(0);
        setInputValue("");
        mentionAddedRef.current = false;
        setEmbedError(false);
      },
      onError: () => {
        if (hasUrl) {
          setEmbedError(true);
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
          setInputValue(newContent);
          inputRef.current.style.height = "auto";
          inputRef.current.style.height = `${inputRef.current.scrollHeight}px`;
          setInputLength(newContent.length);
        }
      },
      [inputRef],
    );

    const handleEmojiInsert = useCallback(
      (emoji: IEmoji) => {
        if (inputRef.current) {
          const currentContent = inputRef.current.value;
          const newContent = `${currentContent} :${emoji.key}: `;

          handleInputChange(newContent);
        }
      },
      [handleInputChange],
    );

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

    // Render overlay content with blue URL segments
    const renderFormattedText = () => {
      const text = inputValue || "";
      if (!text) return <span>&nbsp;</span>;

      const nodes: React.ReactNode[] = [];
      let lastIndex = 0;

      for (const match of text.matchAll(BATTLE_URL_REGEX)) {
        const url = match[0];
        const start = match.index ?? 0;

        if (start > lastIndex) {
          nodes.push(
            <span key={`t-${start}`} className="text-light-3">
              {text.slice(lastIndex, start)}
            </span>,
          );
        }

        nodes.push(
          <span
            key={`u-${start}`}
            className={cn(embedError ? "text-red-400" : "text-blue-400")}
          >
            {url}
          </span>,
        );

        lastIndex = start + url.length;
      }

      if (lastIndex < text.length) {
        nodes.push(
          <span key="t-end" className="text-light-3">
            {text.slice(lastIndex)}
          </span>,
        );
      }

      return nodes;
    };

    return (
      <div className="flex w-full flex-col gap-2">
        <div className="relative flex h-auto w-full items-center gap-1 rounded border border-dark-1 bg-dark-4 p-1 pl-4">
          <div className="relative flex-1">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-0 overflow-hidden whitespace-pre-wrap break-words text-sm font-medium"
            >
              {renderFormattedText()}
            </div>

            <textarea
              placeholder={placeHolderText}
              className={cn(
                "relative z-10 flex size-full resize-none bg-transparent p-0 text-sm font-medium outline-none placeholder:text-light-3 text-transparent caret-light-2",
                !me && "placeholder:text-light-5 caret-light-5",
              )}
              onChange={(e) => handleInputChange(e.target.value)}
              onKeyDown={handleKeyDown}
              ref={inputRef}
              rows={1}
              maxLength={160}
              disabled={!me}
            />
          </div>

          {inputLength > 120 && (
            <div className="absolute bottom-1 right-24 text-xs text-light-5">
              {inputLength}/160
            </div>
          )}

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
            className={cn(
              "!h-full min-w-[34px] p-2",
              hasUrl &&
                !embedError &&
                "bg-blue-500/20 hover:bg-blue-500/30 border-blue-500/40",
              hasUrl &&
                embedError &&
                "bg-red-500/20 hover:bg-red-500/30 border-red-500/40",
            )}
            onClick={handleSendMessage}
            disabled={!me}
          >
            <SendIcon
              className={cn(
                "size-[18px]",
                hasUrl && !embedError && "text-blue-400",
                hasUrl && embedError && "text-red-400",
              )}
            />
          </Button>
        </div>

        <ChatInputBattleBadge
          visible={hasUrl && !!inputValue}
          embedError={embedError}
        />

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
export { ChatInput };
