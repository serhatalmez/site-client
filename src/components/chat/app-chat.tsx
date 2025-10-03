"use client";

declare global {
  interface Window {
    toggleAppChatState?: (() => void) | null;
  }
}

import { Trans } from "@lingui/react/macro";
import { useQuery } from "@tanstack/react-query";
import { usePathname } from "next/navigation";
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

import { Sidebar, SidebarContent, SidebarHeader } from "../ui/sidebar";
import { ChatMessage } from "./app-chat-message";
import { ChatOverlay } from "./app-chat-overlay";
import { RainPopup } from "./app-rain-popup";
import { ChatInput } from "./chat-input";

export function AppChat() {
  const pathname = usePathname();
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

  const { isMobile, isTablet } = useDeviceSize();

  useEffect(() => {
    useAppStore.setState((state) => ({
      sidebarStates: {
        ...state.sidebarStates,
        chat: isMobile ? false : true,
      },
    }));
  }, [isMobile]);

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

  return (
    <div
      style={
        {
          "--sidebar-width": "320px",
          "--sidebar-width-icon": "280px",
        } as React.CSSProperties
      }
      className={"group/sidebar-wrapper flex min-h-svh"}
    >
      <Sidebar
        className="overflow-hidden"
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
        sidebarId="chat"
        mobileMode={isMobile}
      >
        <div
          className={
            "z-20 flex h-[60px] relative flex-row items-center justify-between px-6"
          }
        >
          <div className="relative flex w-full items-center justify-between text-sm">
            <ChatOverlay />
            <RainPopup />
            <span className="text-base font-semibold text-white">Chat</span>
            <span className="flex items-center gap-2">
              <div className="relative size-1.5 rounded-full bg-green-1" />
              <span className="flex items-center gap-2 text-center text-sm font-medium text-light-3">
                <Trans id="chat.players_count">Online: </Trans>
                <span className="font-semibold text-white">{onlines.chat}</span>
              </span>
            </span>
          </div>
        </div>
        <SidebarContent className="relative flex size-full flex-col-reverse overflow-hidden px-6 pb-6">
          <div className="relative flex w-full flex-col items-center gap-3 px-0">
            <div
              ref={chatContainerRef}
              className="hide-scrollbar relative mx-auto flex h-[calc(100vh-120px)] w-full flex-col gap-4 overflow-y-auto overflow-x-hidden"
            >
              {messages.map((message, i) => (
                <div
                  key={i}
                  className="flex w-full translate-x-0 opacity-100 transition-all duration-300 ease-in-out"
                >
                  <ChatMessage
                    key={i}
                    message={message}
                    currentUserId={me?.id ?? ""}
                    onMention={handleMention}
                  />
                </div>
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
