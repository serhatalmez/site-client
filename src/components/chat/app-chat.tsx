"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { MessageSquareIcon } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { getChatMessages } from "@/features/chat/domain";
import { EChatRoom, type IChatMessage } from "@/features/chat/types";
import { useSocket } from "@/hooks/useSocket";
import ChatGeneral from "@/icons/chat_general.svg";
import { cn } from "@/lib/utils";

import { ChatMessage } from "../app-chat-message";
import { ChatRain } from "../app-chat-rain";
import ChatInput from "./chat-input";
import { Sidebar, SidebarContent, SidebarHeader } from "./chat-wrapper";

export function AppChat() {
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

  const { setOnlines } = useAppStore(
    useShallow((state) => ({
      setOnlines: state.setOnlines,
    })),
  );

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

  const [open, setOpen] = useState(false);
  const [isMobileMode, setIsMobileMode] = useState(false);

  const { isMobile, isTablet } = useDeviceSize();

  function toggleSidebar() {
    setOpen((prev) => {
      const newState = !prev;
      sessionStorage.setItem("chatOpen", String(newState));
      return newState;
    });
  }

  useEffect(() => {
    if (sessionStorage.getItem("chatOpen") === null) {
      sessionStorage.setItem("chatOpen", "false");
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedState = sessionStorage.getItem("chatOpen");
      if (savedState !== null) {
        setOpen(savedState === "true");
      }

      window.toggleAppChatState = toggleSidebar;
    }

    return () => {
      if (typeof window !== "undefined") {
        window.toggleAppChatState = null;
      }
    };
  }, []);

  useEffect(() => {
    function handleResize() {
      const width = window.innerWidth;

      if (width < 1280) {
        setIsMobileMode(true);
      } else {
        setIsMobileMode(false);
      }
    }

    handleResize();
  }, [isMobile, isTablet]);

  useEffect(() => {
    const savedState = sessionStorage.getItem("chatOpen");
    if (savedState === null) {
      setOpen(!isMobileMode);
    }
  }, [isMobileMode]);

  useEffect(() => {
    if (isMobileMode) {
      setOpen(false);
    }
  }, [isMobileMode]);

  return (
    <div
      style={
        {
          "--sidebar-width": "280px",
          "--sidebar-width-icon": "280px",
        } as React.CSSProperties
      }
      className={cn(
        "group/sidebar-wrapper flex min-h-svh has-[[data-variant=inset]]:bg-sidebar",
      )}
    >
      <Sidebar
        className="overflow-hidden !border-gray-b !shadow-chat"
        collapsible="offcanvas"
        side="right"
        open={open}
        setOpen={setOpen}
        mobileMode={isMobileMode}
      >
        <SidebarHeader
          className={cn(
            " z-20 flex h-[60px] flex-row items-center justify-between gap-2.5 border-b border-gray-secondary px-3.5",
          )}
        >
          <div className="flex-col items-center text-sm">
            {/* <div className="flex items-center gap-2 " >
              <SidebarTrigger
                onClick={toggleSidebar}
                className="group-data-[collapsible=icon]:hidden"
              />
            </div> */}
            <Button
              variant="ghost"
              size="sm-icon"
              className="fixed right-[20px] top-[11px] z-[1000] flex cursor-pointer items-center justify-center group-data-[collapsible=icon]:hidden"
              onClick={toggleSidebar}
            >
              <MessageSquareIcon />
            </Button>

            <span className="flex items-center gap-2 text-center font-bold text-yellow-2">
              <ChatGeneral />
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
        </SidebarHeader>
        <SidebarContent className="relative flex size-full flex-col-reverse overflow-hidden p-2">
          <div className="relative flex w-full flex-col items-center">
            <div
              ref={chatContainerRef}
              className="hide-scrollbar relative mx-auto flex h-[calc(100vh-120px)] w-full flex-col overflow-y-auto overflow-x-hidden"
            >
              <ChatRain />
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
    </div>
  );
}
