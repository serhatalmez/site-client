"use client";

declare global {
  interface Window {
    toggleAppChatState?: (() => void) | null;
  }
}

import { Trans } from "@lingui/react/macro";
import { useQuery } from "@tanstack/react-query";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useShallow } from "zustand/react/shallow";

import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { getChatMessages } from "@/features/chat/domain";
import { EChatRoom, type IChatMessage } from "@/features/chat/types";
import { useSocket } from "@/hooks/useSocket";

import Chat from "@/icons/chat.svg";
import { settings } from "@/utils/settings";
import { Sidebar, SidebarContent } from "../ui/sidebar";
import { ChatMessage } from "./app-chat-message";
import { ChatOverlay } from "./app-chat-overlay";
import { RainPopup } from "./app-rain-popup";
import { RainPopupSecondary } from "./app-rain-secondary";
import { ChatInput } from "./chat-input";
import { Button } from "../ui/button";

export function AppChat() {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [messages, setMessages] = useState<IChatMessage[]>([]);
  const [isOpen, setIsOpen] = useState(true);

  const { me, onlines } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      onlines: state.onlines,
    })),
  );

  const { data: messagesData } = useQuery({
    queryKey: ["GET_MESSAGES"],
    queryFn: () => getChatMessages(EChatRoom.EN),
  });

  const chatContainerRef = useRef<HTMLDivElement>(null);
  const isAtBottomRef = useRef<boolean>(true);

  const handleScroll = useCallback(() => {
    if (chatContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current;
      const threshold = 50;
      isAtBottomRef.current = scrollHeight - scrollTop - clientHeight <= threshold;
    }
  }, []);

  // we can add this to make a gay ah new message button like to scroll to the bottom
  const scrollToBottom = useCallback(
    (behavior: "smooth" | "instant" = "smooth") => {
      if (chatContainerRef.current) {
        const container = chatContainerRef.current;
        container.scrollTo({
          top: container.scrollHeight,
          behavior: behavior,
        });
      }
    },
    [],
  );

  const handleNewMessage = (message: IChatMessage) => {
    setMessages((prevMessages) => [...prevMessages, message]);
  };

  const handleHideMessage = ({ messageId }: { messageId: number }) => {
    setMessages((prevMessages) =>
      prevMessages.filter((m) => m.id !== messageId),
    );
  };

  const handleOnlineCount = (count: number) => {
    setOnlines({ chat: count });
  };

  useSocket({
    event: "chat:online_count",
    handler: handleOnlineCount,
  });

  useSocket({
    event: "chat:new_message",
    handler: handleNewMessage,
  });

  useSocket({
    event: "chat:new_embedded",
    handler: handleNewMessage,
  });

  useSocket({
    event: "chat:hide_message",
    handler: handleHideMessage,
  });

  const { setOnlines } = useAppStore(
    useShallow((state) => ({
      setOnlines: state.setOnlines,
    })),
  );

  useEffect(() => {
    if (messagesData && messagesData.data) {
      setMessages(messagesData.data);
    }
  }, [messagesData]);

  useEffect(() => {
    if (messages.length > 0 && isAtBottomRef.current) {
      scrollToBottom("instant");
    }
  }, [messages, scrollToBottom]);

  const { isDesktop } = useDeviceSize();

  useEffect(() => {
    setIsOpen(isDesktop);
  }, [isDesktop]);

  useEffect(() => {
    const unsubscribe = useAppStore.subscribe((state, prevState) => {
      if (state.sidebarStates.chat !== prevState.sidebarStates.chat) {
        setIsOpen(state.sidebarStates.chat);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    useAppStore.setState((state) => ({
      sidebarStates: {
        ...state.sidebarStates,
        chat: isOpen,
      },
    }));
  }, [isOpen]);

  const handleMention = (username: string) => {
    if (inputRef.current) {
      const inputValue = inputRef.current.value || "";
      const mentionText = `@${username} `;
      const cursorPosition = inputRef.current.selectionStart;

      const cursorPos = cursorPosition ?? 0;
      const newValue =
        inputValue.slice(0, cursorPos) +
        mentionText +
        inputValue.slice(cursorPos);

      inputRef.current.value = newValue;
      const newCursorPos = cursorPos + mentionText.length;
      inputRef.current.setSelectionRange(newCursorPos, newCursorPos);
    }
  };

  const currentTheme = settings.themeName;

  return (
    <div
      style={
        {
          "--sidebar-width": "var(--chat-width)",
        } as React.CSSProperties
      }
      className={"group/sidebar-wrapper relative z-50 flex h-full"}
    >
      <Sidebar
        className="bg-chat-background"
        collapsible="offcanvas"
        side="right"
        open={isOpen}
        setOpen={setIsOpen}
      >
        <Button
          variant={"secondary"}
          className="absolute top-[70vh]! -left-9 -z-10 pl-3 max-lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Chat />
        </Button>
        <div
          className={
            "relative z-20 flex h-20 max-h-20 flex-col items-center justify-between border-b border-dark-1 px-4"
          }
        >
          <div className="flex h-20 w-full items-center justify-between px-1">
            <span className="pl-3 text-base font-semibold text-white">
              Chat
            </span>
            <div className="flex items-center gap-2 pr-3">
              <div className="relative size-1.5 rounded-full bg-green-1" />
              <span className="flex items-center gap-2 text-center text-sm font-medium text-light-3">
                <Trans id="chat.players_count">Online: </Trans>
                <span className="font-semibold text-white">{onlines.chat}</span>
              </span>
            </div>
          </div>
          <div className="relative flex w-full items-center justify-between text-sm">
            <ChatOverlay />
            {currentTheme === "diamonds" && <RainPopup />}
            {currentTheme === "silo" && <RainPopupSecondary />}
          </div>
        </div>
        <SidebarContent className="relative flex size-full flex-col-reverse overflow-hidden px-4 pb-4">
          <div className="relative flex w-full flex-col items-center gap-2 px-0">
            <div
              ref={chatContainerRef}
              onScroll={handleScroll}
              className="hide-scrollbar relative mx-auto flex h-[calc(100vh-120px)] w-full flex-col gap-3 overflow-y-auto overflow-x-hidden"
            >
              {messages.map((message, i) => (
                <ChatMessage
                  key={i}
                  message={message}
                  currentUserId={me?.id ?? ""}
                  onMention={handleMention}
                />
              ))}
            </div>
            <div
              className="bottom-0 flex w-full"
              onClick={() => scrollToBottom("smooth")}
            >
              <ChatInput ref={inputRef} me={me} />
            </div>
          </div>
        </SidebarContent>
      </Sidebar>
    </div>
  );
}
