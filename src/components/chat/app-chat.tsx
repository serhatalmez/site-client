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
import { getSiteTheme } from "@/utils/get-theme";
import { Sidebar, SidebarContent } from "../ui/sidebar";
import { ChatMessage } from "./app-chat-message";
import { ChatOverlay } from "./app-chat-overlay";
import { RainPopup } from "./app-rain-popup";
import { RainPopupSecondary } from "./app-rain-secondary";
import { RainPopupThemeC } from "./app-rain-themeC";
import { ChatInput } from "./chat-input";
export function AppChat() {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [messages, setMessages] = useState<IChatMessage[]>([]);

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
    if (messages.length > 0) {
      scrollToBottom("instant");
    }
  }, [messages, scrollToBottom]);

  const { sidebarStates } = useAppStore(
    useShallow((state) => ({ sidebarStates: state.sidebarStates })),
  );

  const open = useMemo(() => {
    return sidebarStates.chat;
  }, [sidebarStates]);

  const { isDesktop } = useDeviceSize();

  useEffect(() => {
    useAppStore.setState((state) => ({
      sidebarStates: {
        ...state.sidebarStates,
        chat: !isDesktop ? false : true,
      },
    }));
  }, [isDesktop]);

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

  const currentTheme = getSiteTheme();

  return (
    <div
      style={
        {
          "--sidebar-width": "320px",
          "--sidebar-width-icon": "280px",
        } as React.CSSProperties
      }
      className={"group/sidebar-wrapper relative flex z-50 min-h-svh"}
    >
      <div className="fixed -left-[36px] rounded-l-lg w-[36px] h-[44px] top-0 bg-[#101315] text-light-4 z-50 cursor-pointer flex items-center justify-center">
        <Chat className="size-[14px]" />
      </div>
      <Sidebar
        className="overflow-hidden bg-chat-background"
        collapsible="offcanvas"
        side="right"
        open={open}
        setOpen={(open) => {
          useAppStore.setState((state) => ({
            sidebarStates: {
              ...state.sidebarStates,
              chat: open,
            },
          }));
        }}
      >
        <div
          className={
            "relative z-20 h-20 max-h-20 flex border-b border-header-border flex-col items-center justify-between px-4"
          }
        >
          <div className="flex items-center w-full justify-between h-20 px-1">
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
            {currentTheme.sidebarTheme === "themeA" && <RainPopup />}
            {currentTheme.sidebarTheme === "themeB" && <RainPopupSecondary />}
            {currentTheme.sidebarTheme === "themeC" && <RainPopupThemeC />}
          </div>
        </div>
        <SidebarContent className="relative flex size-full flex-col-reverse overflow-hidden px-4 pb-4">
          <div className="relative flex w-full flex-col items-center gap-3 px-0">
            <div
              ref={chatContainerRef}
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
