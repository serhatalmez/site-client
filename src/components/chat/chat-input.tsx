import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import type { RefObject } from "react";
import VerifiedIcon from "@/icons/verified.svg";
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
import type { FullUser } from "@/features/user/types";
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
  me: FullUser | null;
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
    const [isSending, setIsSending] = useState(false);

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

    const handleSendMessage = useCallback(async () => {
      if (isSending) return;
      if (inputRef.current && inputRef.current.value.trim() !== "") {
        setIsSending(true);
        try {
          await onSendMessage.mutateAsync({
            room: EChatRoom.EN,
            message: inputRef.current.value.trim(),
          });
        } catch (error) {
        } finally {
          setIsSending(false);
        }
      }
    }, [inputRef, onSendMessage, isSending]);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (event.key === "Enter" && inputRef.current) {
        event.preventDefault();
        if (!isSending) {
          handleSendMessage();
        }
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
        <div className="relative flex h-auto w-full items-center gap-2 rounded-lg bg-[#0F1112] p-3 pl-4">
          <div className="relative flex-1">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-0 overflow-hidden whitespace-pre-wrap wrap-break-word text-sm font-medium"
            >
              {renderFormattedText()}
            </div>

            <textarea
              placeholder={placeHolderText}
              className={cn(
                "relative z-10 flex size-full resize-none bg-transparent p-0 text-sm font-medium outline-hidden placeholder:text-[#383C44] text-light-2",
                (!me || isSending) && "placeholder:text-light-4 caret-light-5",
              )}
              onChange={(e) => handleInputChange(e.target.value)}
              onKeyDown={handleKeyDown}
              ref={inputRef}
              rows={1}
              maxLength={160}
              disabled={!me || isSending}
            />
          </div>

          {inputLength > 120 && (
            <div className="absolute bottom-1 right-24 text-xs text-light-2">
              {inputLength}/160
            </div>
          )}

          <Popover>
            <PopoverTrigger disabled={!me || isSending} asChild>
              <Button variant="link">
                <Emoji className="size-4!" />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              variant="secondary"
              className="right-2 z-99999 mb-4 mr-5 bg-none"
            >
              <ChatEmoji insertEmoji={handleEmojiInsert} />
            </PopoverContent>
          </Popover>
          <Button
            variant={"link"}
            className={cn(
              hasUrl &&
                !embedError &&
                "bg-blue-500/20 hover:bg-blue-500/30 border-blue-500/40",
              hasUrl &&
                embedError &&
                "bg-red-500/20 hover:bg-red-500/30 border-red-500/40",
            )}
            onClick={handleSendMessage}
            disabled={!me || isSending}
          >
            <SendIcon
              className={cn(
                "size-4!",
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

        <div className="flex w-full justify-between py-1">
          <Button
            variant={"link"}
            onClick={handleSendTipButtonClick}
            disabled={!me}
          >
            <Tip className="size-4" />
            <div className="text-sm font-medium">
              {" "}
              <Trans id="chat.footer.tip">Send Tip</Trans>
            </div>
          </Button>

          <Button
            variant={"link"}
            onClick={() => chatRulesModal.openModal({ type: "CHAT" })}
          >
            <ChatRules className="size-4" />
            <div className="text-sm font-medium">
              <Trans id="chat.footer.rules">Chat Rules</Trans>
            </div>
          </Button>
        </div>
      </div>
    );
  },
);

ChatInput.displayName = "ChatInput";
export { ChatInput };
