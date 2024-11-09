"use client";

import { Textarea } from "@headlessui/react";
import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { emojis } from "@/constants/emojis";
import { Icons } from "@/constants/icons";
import { useAppContext } from "@/contexts/AppContext";
import { useChatContext } from "@/contexts/ChatContext/ChatContext";
import { useRainContext } from "@/contexts/RainContext/RainContext";
import { useSocketContext } from "@/contexts/SocketContext";
import type { IEmoji } from "@/types/emoji";

import { LevelArea } from "../LevelArea";
import { ChatEmoji } from "./ChatEmoji";

export function AppChat() {
  const { socket } = useSocketContext();

  const { messages, isEmojisOpen, onSendMessage, setIsEmojisOpen } =
    useChatContext();
  const { rain, onJoinRain, onTipRain } = useRainContext();
  const [isPaused, setIsPaused] = useState(false);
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

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (!isPaused) {
      scrollToBottom();
    }
  }, [isPaused, messages]);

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

  // const MemoizedChatRain = useMemo(
  //   () => (
  //     <ChatRain rain={rain} onJoinRain={onJoinRain} onTipRain={onTipRain} />
  //   ),
  //   [rain, onJoinRain, onTipRain],
  // );

  const handleMessageFormatting = (message: string) => {
    return message.replace(/:(\w+):/g, (match: any, emojiKey: any) => {
      const emoji = emojis.find((e) => e.key === emojiKey);
      if (!emoji) return match;
      return `<img src="/assets/img/app/sidebar/chat/emojis/${emoji.path}" alt="${emojiKey}" width="24" height="24" />`;
    });
  };

  return (
    <SidebarProvider
      style={{
        // @ts-ignore
        "--sidebar-width": "16rem",
        "--sidebar-width-mobile": "16rem",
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
          <div className="flex-col items-center text-sm">
            <span className="text-center font-bold text-gold-main">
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
        <SidebarContent className="relative flex size-full flex-col-reverse overflow-y-auto p-[7px]">
          <div className="relative flex w-full flex-col">
            {/* Rain */}
            <div className="sticky top-0 z-10 flex h-20 max-w-full items-center justify-between overflow-hidden rounded-xl border border-gray-17 bg-gray-main/85 backdrop-blur-md">
              <div className="ml-2 flex items-center gap-[11px]">
                <Icons.Coin className="size-9" />
                <span className="flex flex-col font-normal">
                  <span className="text-sm text-white">1,723.44</span>
                  <span className="text-xs text-white/50">Rain pool</span>
                </span>
              </div>
              <div className="mr-2 flex items-center gap-[13px]">
                <Button variant="secondary" className="size-8">
                  <Icons.TipRain />
                </Button>
                <Button
                  variant="spriteSecondary"
                  shadows="gold"
                  className="h-8 w-[60px]"
                >
                  Join
                </Button>
              </div>
              <span className="absolute bottom-0 h-px w-full bg-primary"></span>
            </div>
            {/* Messages */}
            <div className="mb-14 flex size-full flex-col items-end overflow-x-hidden">
              {messages.map((message, i) => {
                const isMention = message.message.includes(
                  `@${me?.displayName || ""}`,
                );
                return (
                  <div
                    key={i}
                    className="flex w-[220px] flex-col gap-2.5 border-b border-b-[#1A1A1A] px-3 py-[18px]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Image
                        className="size-10 rounded-full border border-gray-17 bg-gray-17"
                        src={message.user.avatar}
                        alt="User Avatar"
                        width={31}
                        height={31}
                      />
                      <span>{message.user.displayName}</span>
                      <LevelArea level={1} />
                    </div>
                    <div
                      className="break-words pl-4 text-left text-xs tracking-wider text-white/80"
                      dangerouslySetInnerHTML={{
                        __html: handleMessageFormatting(message.message),
                      }}
                    ></div>
                  </div>
                );
              })}
            </div>
            {/* Input field */}
            {isEmojisOpen && <ChatEmoji insertEmoji={handleEmojiInsert} />}
            <div className="sticky bottom-0 flex h-10 w-full items-center rounded-md border border-gray-b bg-gray-main p-1">
              <Textarea
                placeholder="Type something..."
                className="size-full resize-none rounded-md bg-gray-main p-2 text-xs text-white/50"
                value={inputContent}
                onChange={(e) => handleInputChange(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <Button
                variant="outline"
                className="size-8 hover:border-gold-main hover:text-gold-main"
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
