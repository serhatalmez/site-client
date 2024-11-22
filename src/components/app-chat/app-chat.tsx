"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Icons } from "@/constants/icons";
import { useAppContext } from "@/contexts/AppContext";
import { useChatContext } from "@/contexts/ChatContext/ChatContext";
import { useRainContext } from "@/contexts/RainContext/RainContext";
import type { IEmoji } from "@/types/emoji";

import { ChatEmoji } from "./ChatEmoji";
import { ChatMessage } from "./ChatMessage";
import { ChatRain } from "./ChatRain";

export function AppChat() {
  const { messages, onSendMessage, onlineCount } = useChatContext();
  const { me, tabsState, setTabsState } = useAppContext();
  const { rain, onJoinRain, onTipRain } = useRainContext();

  const [isEmojisOpen, setIsEmojisOpen] = useState(false);
  const [inputContent, setInputContent] = useState("");

  const chatContainerRef = useRef<HTMLDivElement>(null);

  const mentionAddedRef = useRef(false);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    const scrollToBottom = () => {
      if (chatContainerRef.current) {
        const container = chatContainerRef.current;
        // Smooth scroll to bottom
        container.scrollTo({
          top: container.scrollHeight,
          behavior: "smooth",
        });
      }
    };

    // Small delay to ensure content is rendered
    const timeoutId = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timeoutId);
  }, [messages]);

  const handleInputChange = useCallback((newContent: string) => {
    setInputContent(newContent);
  }, []);

  const handleSendMessage = useCallback(() => {
    onSendMessage(inputContent);
    setInputContent("");
  }, [inputContent, onSendMessage]);

  const handleToggleEmojis = () => {
    setIsEmojisOpen(!isEmojisOpen);
  };

  const handleEmojiInsert = useCallback((emoji: IEmoji) => {
    setInputContent((prevContent) => `${prevContent} :${emoji.key}: `);
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && inputContent.trim()) {
      handleSendMessage();
      mentionAddedRef.current = false;
    }
  };

  const MemoizedChatRain = useMemo(
    () => (
      <ChatRain rain={rain} onJoinRain={onJoinRain} onTipRain={onTipRain} />
    ),
    [rain, onJoinRain, onTipRain],
  );

  const handleChatChange = (state: boolean) => {
    setTabsState("chat", state);
  };
  return (
    <SidebarProvider
      style={{
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        "--sidebar-width": "280px",
        "--sidebar-width-mobile": "280px",
      }}
      open={tabsState.chat}
      onOpenChange={handleChatChange}
    >
      <Sidebar
        className="overflow-hidden !border-gray-secondary"
        collapsible="offcanvas"
        side="right"
      >
        <SidebarHeader
          className={twMerge(
            "flex h-[60px] flex-row items-center justify-between gap-2.5 border-b border-gray-secondary px-3.5",
          )}
        >
          <div className="flex-col items-center text-sm">
            <span className="text-center font-bold text-gold-main">
              GENERAL CHAT
            </span>
            <span className="flex items-center gap-2.5">
              <div className="drop- relative flex size-2 items-center justify-center rounded-full bg-gradient-to-b from-[#5AEA01] to-[#2F7A01] p-px drop-shadow">
                <div className="absolute size-[7px] rounded-full bg-[#5AEA01]"></div>
              </div>
              <span className="text-center text-white/80">
                Players: {onlineCount}
              </span>
            </span>
          </div>
          <SidebarTrigger>
            <Icons.ChatToggle />
          </SidebarTrigger>
        </SidebarHeader>
        <SidebarContent className="relative flex size-full flex-col-reverse overflow-hidden p-2">
          <div className="relative flex w-full flex-col items-center">
            <div
              ref={chatContainerRef}
              className="hide-scrollbar relative mx-auto mb-12 flex h-[calc(100vh-120px)] w-full flex-col items-end overflow-y-auto overflow-x-hidden"
            >
              {MemoizedChatRain}
              {messages.map((message, i) => {
                return (
                  <ChatMessage
                    key={i}
                    message={message}
                    currentUserId={me?.id ?? ""}
                  />
                );
              })}
            </div>

            {isEmojisOpen && (
              <div className="flex w-full items-center justify-center">
                <ChatEmoji insertEmoji={handleEmojiInsert} />
              </div>
            )}

            <div className="fixed bottom-2 flex w-[260px] items-center rounded-md border border-gray-b bg-gray-main p-2">
              <input
                placeholder="Type something..."
                className="size-full resize-none rounded-md bg-gray-main p-2 pl-1 text-sm text-white/50"
                value={inputContent}
                onChange={(e) => handleInputChange(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <Button
                variant="outline"
                className="size-8 bg-gray-secondary"
                onClick={() => me && handleToggleEmojis()}
              >
                <Icons.Emoji />
              </Button>
            </div>
            <div className="bg-red absolute h-full"></div>
          </div>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}
