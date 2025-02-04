"use client";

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
import { Icons } from "@/constants/icons";
// import { useChatContext } from "@/contexts/ChatContext/ChatContext";
import { EModalType } from "@/contexts/ModalContext";
import { useRainContext } from "@/contexts/RainContext/RainContext";
import { useAppStore } from "@/features/app/store";
import { useModal } from "@/hooks/useModal";
import type { IEmoji } from "@/types/emoji";

import { ChatEmoji } from "./app-chat-emoji";
import { ChatMessage } from "./app-chat-message";
import { ChatRain } from "./app-chat-rain";
import { useMutation, useQuery } from "@tanstack/react-query";
import { CHAT_QUERY_KEYS } from "@/features/chat/constants";
import { getChatMessages, sendChatMessage } from "@/features/chat/domain";
import { EChatRoom, IChatMessage } from "@/features/chat/types";
import { useSocket } from "@/hooks/useSocket";
import { IRain } from "@/contexts/RainContext/types";

export function AppChat() {
  const [currentRoom, setCurrentRoom] = useState<EChatRoom>(EChatRoom.EN);
  const [messages, setMessages] = useState<IChatMessage[]>([]);
  // const { onSendMessage } = useChatContext();

  const { setOnlines } = useAppStore(
    useShallow((state) => ({
      setOnlines: state.setOnlines,
    })),
  );

  const handleNewMessage = (message: IChatMessage) => {
    setMessages((prevMessages) => [...prevMessages, message]);
  };

  const handleOnlineCount = (count: number) => {
    setOnlines({ chat: count });
  };

  const { data: messagesData } = useQuery({
    queryKey: ["CHAT_QUERY_KEYS.GET_CHAT_MESSAGES"],
    queryFn: () => getChatMessages(currentRoom),
  });

  const sendMessageMutation = useMutation({
    mutationFn: () => sendChatMessage(currentRoom, inputContent),
    onSuccess: () => {
      setInputContent("");
    },
  });

  useSocket({
    event: "chat:newMessage",
    handler: handleNewMessage,
  });

  useSocket({
    event: "chat:onlineCount",
    handler: handleOnlineCount,
  });

  useEffect(() => {
    if (messagesData) setMessages(messagesData?.data);
  }, [messagesData]);

  const { me, tabsState, setTabsState, onlines } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      tabsState: state.tabsState,
      setTabsState: state.setTabsState,
      onlines: state.onlines,
    })),
  );

  const { onJoinRain, onTipRain } = useRainContext();

  const [isEmojisOpen, setIsEmojisOpen] = useState(false);
  const [isOptionsOpen, setIsOptionsOpen] = useState(false);
  const [inputContent, setInputContent] = useState("");

  const chatContainerRef = useRef<HTMLDivElement>(null);

  const mentionAddedRef = useRef(false);
  const tipModal = useModal(EModalType.TIP);
  const chatRulesModal = useModal(EModalType.INFO_MODAL);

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

  const handleOptionsToggle = () => {
    setIsOptionsOpen(!isOptionsOpen);
    setIsEmojisOpen(false);
  };

  const handleSendMessage = useCallback(() => {
    sendMessageMutation.mutate();
  }, [inputContent]);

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
      handleSendMessage();
      mentionAddedRef.current = false;
    }
  };
  const handleMention = useCallback(
    (username: string) => {
      // Check if we're already mentioning this user
      if (!inputContent.includes(`@${username}`)) {
        // If input is empty, just add the mention
        if (inputContent.trim() === "") {
          setInputContent(`@${username} `);
        } else {
          // If input has content, add mention at cursor position or end
          setInputContent(`${inputContent} @${username} `);
        }
      }
    },
    [inputContent],
  );

  const MemoizedChatRain = useMemo(
    () => <ChatRain onJoinRain={onJoinRain} onTipRain={onTipRain} />,
    [onJoinRain, onTipRain],
  );

  const handleChatChange = (state: boolean) => {
    setTabsState("chat", state);
  };

  return (
    <SidebarProvider
      style={{
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        "--sidebar-width": "17.5rem",
        "--sidebar-width-mobile": "17.5rem",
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
            " z-20 flex h-[3.75rem] flex-row items-center justify-between gap-2.5 border-b border-gray-secondary px-3.5",
          )}
        >
          <div className="flex-col items-center text-sm">
            <span className="font-bold text-center text-gold-main">
              GENERAL CHAT
            </span>
            <span className="flex items-center gap-2.5">
              <div className="drop- relative flex size-2 items-center justify-center rounded-full bg-gradient-to-b from-[#5AEA01] to-[#2F7A01] p-px drop-shadow">
                <div className="absolute size-[.4375rem] rounded-full bg-[#5AEA01]"></div>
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
        <SidebarContent className="relative flex flex-col-reverse p-2 overflow-hidden size-full">
          <div className="relative flex flex-col items-center w-full">
            <div
              ref={chatContainerRef}
              className="hide-scrollbar relative mx-auto flex h-[calc(100vh-7.5rem)] w-full flex-col overflow-y-auto overflow-x-hidden"
            >
              {MemoizedChatRain}
              {messages &&
                messages.map((message, i) => {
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
                        onMention={handleMention}
                      />
                    </motion.div>
                  );
                })}
            </div>
            <div className="flex items-center w-full bottom-2">
              <div className="relative flex items-center w-full gap-1">
                {isEmojisOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute flex flex-col w-full gap-1 rounded bottom-16 border-gray-secondary bg-dark-secondary/90"
                  >
                    <ChatEmoji insertEmoji={handleEmojiInsert} />
                  </motion.div>
                )}
                {isOptionsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    key={`options-${isOptionsOpen}`}
                    className="absolute flex flex-col w-full gap-1 rounded bottom-16 border-gray-secondary bg-dark-secondary/90"
                  >
                    <Button
                      variant="secondary"
                      className="justify-start text-foreground"
                      onClick={() => tipModal.openModal()}
                    >
                      <Icons.TipRain />
                      Send a tip
                    </Button>
                    <Button
                      variant="secondary"
                      className="justify-start text-foreground"
                      onClick={() => chatRulesModal.openModal({ type: "CHAT" })}
                    >
                      <Icons.ChatRules /> Chat rules
                    </Button>
                  </motion.div>
                )}

                <input
                  placeholder="Type something..."
                  className="flex h-10 px-2 text-sm text-white rounded-md resize-none size-full bg-gray-main placeholder:text-foreground"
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
                  className="flex items-center justify-center w-4 h-8"
                  onClick={handleOptionsToggle}
                >
                  <Icons.ThreeDots />
                </Button>
              </div>
            </div>
          </div>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}
