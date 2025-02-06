"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { MessageSquareIcon } from "lucide-react";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { useRainContext } from "@/contexts/RainContext/RainContext";
import { useAppStore } from "@/features/app/store";
import { getChatMessages, sendChatMessage } from "@/features/chat/domain";
import { EChatRoom, type IChatMessage } from "@/features/chat/types";
import { useSocket } from "@/hooks/useSocket";

import { ChatMessage } from "./app-chat-message";
import { ChatRain } from "./app-chat-rain";

export function AppChat() {
  const [messages, setMessages] = useState<IChatMessage[]>([]);

  const { me, tabsState, setTabsState, onlines } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      tabsState: state.tabsState,
      setTabsState: state.setTabsState,
      onlines: state.onlines,
    })),
  );

  const { data: messagesData } = useQuery({
    queryKey: ["GET_MESSAGES"],
    queryFn: () => getChatMessages(EChatRoom.EN),
  });

  const { rain, onJoinRain, onTipRain } = useRainContext();

  // const [isEmojisOpen, setIsEmojisOpen] = useState(false);
  // const [isOptionsOpen, setIsOptionsOpen] = useState(false);
  // const [inputContent, setInputContent] = useState("");

  // const onSendMessage = useMutation({
  //   mutationFn: sendChatMessage,
  //   onSuccess: () => {
  //     setInputContent("");
  //   },
  // });

  const chatContainerRef = useRef<HTMLDivElement>(null);

  // const mentionAddedRef = useRef(false);
  // const tipModal = useModal(EModalType.TIP);
  // const chatRulesModal = useModal(EModalType.INFO_MODAL);

  const handleNewMessage = (message: IChatMessage) => {
    setMessages((prevMessages) => [...prevMessages, message]);
  };

  useSocket({
    event: "chat:new_message",
    handler: handleNewMessage,
  });

  const { setOnlines } = useAppStore(
    useShallow((state) => ({
      setOnlines: state.setOnlines,
    })),
  );

  const handleOnlineCount = (count: number) => {
    setOnlines({ chat: count });
  };

  useSocket({
    emit: "chat:get_online_count",
    handler: handleOnlineCount,
  });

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

  useEffect(() => {
    if (messagesData) {
      setMessages(messagesData.data);
    }
  }, [messagesData]);

  // const handleMention = useCallback((username: string) => {
  //   // Check if we're already mentioning this user
  //   if (!inputContent.includes(`@${username}`)) {
  //     // If input is empty, just add the mention
  //     if (inputContent.trim() === "") {
  //       setInputContent(`@${username} `);
  //     } else {
  //       // If input has content, add mention at cursor position or end
  //       setInputContent(`${inputContent} @${username} `);
  //     }
  //   }
  // }, []);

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
      {!tabsState.chat && (
        <Button
          variant={"secondary"}
          onClick={() => handleChatChange(true)}
          className="absolute right-4 top-2.5 z-[10000] hidden h-10 min-w-10 cursor-pointer md:block"
        >
          <MessageSquareIcon size={48} />
        </Button>
      )}

      <Sidebar
        className="overflow-hidden !border-gray-b !shadow-chat"
        collapsible="offcanvas"
        side="right"
      >
        <SidebarHeader
          className={twMerge(
            " z-20 flex h-[60px] flex-row items-center justify-between gap-2.5 border-b border-gray-secondary px-3.5",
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
              <span className="text-center text-foreground">
                Players: {onlines.chat}
              </span>
            </span>
          </div>
          <SidebarTrigger>
            <MessageSquareIcon />
          </SidebarTrigger>
        </SidebarHeader>
        <SidebarContent className="relative flex size-full flex-col-reverse overflow-hidden p-2">
          <div className="relative flex w-full flex-col items-center">
            <div
              ref={chatContainerRef}
              className="hide-scrollbar relative mx-auto flex h-[calc(100vh-120px)] w-full flex-col overflow-y-auto overflow-x-hidden"
            >
              {MemoizedChatRain}
              {messages.map((message, i) => {
                return (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    key={i}
                    className="flex w-full"
                  >
                    <ChatMessage
                      key={i}
                      message={message}
                      currentUserId={me?.id ?? ""}
                      onMention={() => {}}
                    />
                  </motion.div>
                );
              })}
            </div>
            <div className="bottom-2 flex w-full items-center">
              <ChatInput />
            </div>
          </div>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

import { Icons } from "@/constants/icons";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import type { IEmoji } from "@/types/emoji";

import { ChatEmoji } from "./app-chat-emoji";

const ChatInput = () => {
  const mentionAddedRef = useRef(false);
  const tipModal = useModal(EModalType.TIP);
  const chatRulesModal = useModal(EModalType.INFO_MODAL);
  const [isEmojisOpen, setIsEmojisOpen] = useState(false);
  const [isOptionsOpen, setIsOptionsOpen] = useState(false);
  const [inputContent, setInputContent] = useState("");

  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const onSendMessage = useMutation({
    mutationFn: sendChatMessage,
    onSuccess: () => {
      setInputContent("");
    },
  });

  const handleInputChange = useCallback((newContent: string) => {
    setInputContent(newContent);
  }, []);

  const handleOptionsToggle = () => {
    setIsOptionsOpen(!isOptionsOpen);
    setIsEmojisOpen(false);
  };

  const handleToggleEmojis = () => {
    setIsEmojisOpen(!isEmojisOpen);
    setIsOptionsOpen(false);
  };

  const handleEmojiInsert = useCallback((emoji: IEmoji) => {
    setInputContent((prevContent) => `${prevContent} :${emoji.key}: `);
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && inputContent.trim()) {
      event.preventDefault();
      onSendMessage.mutate({
        room: EChatRoom.EN,
        message: inputContent,
      });
      mentionAddedRef.current = false;
    }
  };

  return (
    <div className="relative flex w-full items-center gap-1">
      {isEmojisOpen && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-10 mb-3 flex w-full"
        >
          <ChatEmoji insertEmoji={handleEmojiInsert} />
        </motion.div>
      )}
      {isOptionsOpen && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          exit={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-10 mb-3 flex w-full flex-col gap-2 bg-dark-secondary"
        >
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => tipModal.openModal()}
          >
            <Icons.TipRain />
            Send a tip
          </Button>
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => chatRulesModal.openModal({ type: "CHAT" })}
          >
            <Icons.ChatRules /> Chat rules
          </Button>
        </motion.div>
      )}

      <input
        placeholder="Type something..."
        className="flex size-full h-10 resize-none rounded-md bg-gray-main px-2 text-sm text-white placeholder:text-foreground"
        value={inputContent}
        onChange={(e) => handleInputChange(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <Button
        variant="secondary"
        className="size-8"
        onClick={() => me && handleToggleEmojis()}
      >
        <Icons.Emoji />
      </Button>
      <Button
        variant="secondary"
        className="flex h-8 w-4 items-center justify-center"
        onClick={handleOptionsToggle}
      >
        <Icons.ThreeDots />
      </Button>
    </div>
  );
};
