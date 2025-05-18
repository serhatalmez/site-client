"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { getChatMessages } from "@/features/chat/domain";
import { EChatRoom, type IChatMessage } from "@/features/chat/types";
import { useSocket } from "@/hooks/useSocket";
import { cn } from "@/lib/utils";

import { ChatMessage } from "../app-chat-message";
import { ChatOverlay } from "./app-chat-overlay";
import { RainPopup } from "./app-rain-popup";
import ChatInput from "./chat-input";
import { Sidebar, SidebarContent, SidebarHeader } from "./chat-wrapper";

export function AppChat() {
  const [messages, setMessages] = useState<IChatMessage[]>([]);
  const [inputRef, setInputRef] = useState<HTMLInputElement | null>(null);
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

  const handleMention = (username: string) => {
    if (inputRef) {
      const inputValue = inputRef.value;
      const mentionText = `@${username} `;
      const cursorPosition = inputRef.selectionStart;

      // Insert the mention at the cursor position
      const cursorPos = cursorPosition ?? 0; // Default to 0 if null
      const newValue =
        inputValue.slice(0, cursorPos) +
        mentionText +
        inputValue.slice(cursorPos);

      // Update the input value and set the cursor position
      inputRef.value = newValue;
      const newCursorPos = cursorPos + mentionText.length;
      inputRef.setSelectionRange(newCursorPos, newCursorPos);
    }
  };

  return (
    <div
      style={
        {
          "--sidebar-width": "280px",
          "--sidebar-width-icon": "280px",
        } as React.CSSProperties
      }
      className={cn("group/sidebar-wrapper flex min-h-svh")}
    >
      <Sidebar
        className="overflow-hidden !border-gray-b px-1 py-6 pt-0"
        collapsible="offcanvas"
        side="right"
        open={open}
        setOpen={setOpen}
        mobileMode={isMobileMode}
      >
        <SidebarHeader
          className={cn(
            " z-20 flex h-[60px] relative flex-row items-center justify-between gap-2",
          )}
        >
          <div className="relative flex w-full items-center justify-between text-sm ">
            <ChatOverlay />
            <RainPopup />
            <span className="text-base font-semibold text-white">Chat</span>
            <span className="flex items-center gap-2.5">
              <div className="relative flex size-1.5 items-center justify-center rounded-full">
                <div className="absolute size-full rounded-full bg-green-1"></div>
              </div>
              <span className="flex items-center gap-2 text-center text-sm font-medium text-light-2">
                Players:
                <span className="font-semibold text-white">{onlines.chat}</span>
              </span>
            </span>
          </div>
        </SidebarHeader>
        <SidebarContent className="relative flex size-full flex-col-reverse overflow-hidden">
          <div className="relative flex w-full flex-col items-center gap-6 px-0 xl:px-4">
            <div
              ref={chatContainerRef}
              className="hide-scrollbar relative mx-auto flex h-[calc(100vh-120px)] w-full flex-col gap-3 overflow-y-auto overflow-x-hidden"
            >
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
                      onMention={handleMention}
                    />
                  </motion.div>
                );
              })}
            </div>
            <div className="bottom-2 flex w-full items-center">
              <ChatInput setInputRef={setInputRef} />
            </div>
          </div>
        </SidebarContent>
      </Sidebar>
    </div>
  );
}
