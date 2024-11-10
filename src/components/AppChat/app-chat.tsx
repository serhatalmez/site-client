"use client";

import { Textarea } from "@headlessui/react";
import Image from "next/image";
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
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
import { useSocketContext } from "@/contexts/SocketContext";
import type { IEmoji } from "@/types/emoji";

import { ChatEmoji } from "./ChatEmoji";
import { ChatMessage } from "./ChatMessage";
import { ChatRain } from "./ChatRain";

export function AppChat() {
  const { socket } = useSocketContext();
  const { messages, isEmojisOpen, onSendMessage, setIsEmojisOpen } = useChatContext();
  const { rain, onJoinRain, onTipRain } = useRainContext();
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const { me } = useAppContext();
  const [inputContent, setInputContent] = useState("");
  const [mentionedUser, setMentionedUser] = useState<string | null>(null);
  const mentionAddedRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    socket.emit("chat:rain:getLastInfo");
    socket.emit("chat:onlineCount:getInfo");
  }, [socket]);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    const scrollToBottom = () => {
      if (chatContainerRef.current) {
        const container = chatContainerRef.current;
        // Smooth scroll to bottom
        container.scrollTo({
          top: container.scrollHeight,
          behavior: 'smooth'
        });
      }
    };

    // Small delay to ensure content is rendered
    const timeoutId = setTimeout(scrollToBottom, 100);
    return () => clearTimeout(timeoutId);
  }, [messages]);

  const handleMention = useCallback((username: string) => {
    setMentionedUser(username);
    setInputContent((prevContent) => `@${username} ${prevContent}`);
  }, []);

  const handleInputChange = useCallback((newContent: string) => {
    setInputContent(newContent);
  }, []);

  const handleSendMessage = useCallback(() => {
    onSendMessage(inputContent);
    setInputContent("");
    setMentionedUser(null);
  }, [inputContent, onSendMessage]);

  const handleToggleEmojis = () => {
    setIsEmojisOpen(!isEmojisOpen);
  };

  const handleEmojiInsert = useCallback((emoji: IEmoji) => {
    setInputContent((prevContent) => `${prevContent} :${emoji.key}: `);
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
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

  return (
    <SidebarProvider
      style={{
        // @ts-ignore
        "--sidebar-width": "280px",
        "--sidebar-width-mobile": "280px",
      }}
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
          <div className="flex-col items-center text-sm ">
            <span className="font-bold text-center text-gold-main">
              GENERAL CHAT
            </span>
            <span className="flex items-center gap-2.5">
              <div className="drop- relative flex size-2 items-center justify-center rounded-full bg-gradient-to-b from-[#5AEA01] to-[#2F7A01] p-px drop-shadow">
                <div className="absolute size-[7px] rounded-full bg-[#5AEA01]"></div>
              </div>
              <span className="text-center text-white/80">Players: 1,242</span>
            </span>
          </div>
          <SidebarTrigger>
            <Icons.ChatToggle />
          </SidebarTrigger>
        </SidebarHeader>
        <SidebarContent className="relative flex size-full flex-col-reverse p-[7px] overflow-hidden">
          <div className="relative flex flex-col items-center w-full">
            <div 
              ref={chatContainerRef}
              className="relative flex flex-col items-end mx-auto w-full mb-8 overflow-x-hidden overflow-y-auto h-[calc(100vh-80px)]"
            >
              {MemoizedChatRain}
              {messages.map((message, i) => {
                const isMention = message.message.includes(
                  `@${me?.displayName || ""}`,
                );
                return (
                  <ChatMessage 
                    key={i}
                    message={message} 
                    currentUserId={""}
                    onMention={handleMention}
                  />
                );
              })}
            </div>
            {isEmojisOpen && <ChatEmoji insertEmoji={handleEmojiInsert} />}
            <div className="fixed flex items-center w-[260px] h-10 p-1 border rounded-md bottom-1 border-gray-b bg-gray-main">
              <Textarea
                placeholder="Type something..."
                className="p-2 text-xs rounded-md resize-none size-full bg-gray-main text-white/50"
                value={inputContent}
                onChange={(e) => handleInputChange(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <Button
                variant="outline"
                className="size-8 bg-gray-secondary hover:border-gold-main hover:text-gold-main"
                onClick={() => me && handleToggleEmojis()}
              >
                <Icons.Emoji />
              </Button>
            </div>
            <div className="absolute h-full bg-red"></div>
          </div>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}