import { useState, useEffect, useRef } from "react";
import { ChatInput } from "@/components/Sidebar/Chat/ChatInput";
import { ChatMessage } from "@/components/Sidebar/Chat/ChatMessage/ChatMessage";
import { ChatRain } from "@/components/Sidebar/Chat/ChatRain/ChatRain";
import { ChatEmoji } from "@/components/Sidebar/Chat/ChatEmoji/ChatEmoji";
import { IEmoji } from "@/types/emoji";
import "@/components/Sidebar/Chat/Chat.scss";
import { useChatContext } from "@/contexts/ChatContext/ChatContext";
import React from "react";
import { useAppContext } from "@/contexts/AppContext";

interface User {
  avatar: string;
  role: string;
  displayName: string;
  xp?: number;
}

interface Message {
  type: "USER" | "SYS";
  user?: User;
  content: string;
}

const Chat = () => {
  const [emojis, setEmojis] = useState<IEmoji[]>([]);
  const { messages, isEmojisOpen, rain, onJoinRain, onTipRain } =
    useChatContext();
  const [isPaused, setIsPaused] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const onUserClick = (user: any) => {
    // Handle user click
  };
  const { me } = useAppContext();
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
  }, [messages]);

  return (
    <div className="chat">
      <div className="wrap">
        <div className="chat-container">
          <div
            id="chatMessages"
            className="messages px-3 py-3"
            ref={chatContainerRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {messages.map((message, i) => {
              const isMention = message.message.includes(
                `@${me?.displayName || ""}`
              );
              return (
                <React.Fragment key={`message-${i}`}>
                  <ChatMessage
                    message={message}
                    onUserClick={onUserClick}
                    isMention={isMention}
                    currentUserId={me?.id || ""}
                  />
                </React.Fragment>
              );
            })}
          </div>

          <ChatRain rain={rain} onJoinRain={onJoinRain} onTipRain={onTipRain} />

          {isEmojisOpen && <ChatEmoji />}

          <ChatInput />
        </div>

        <div className="gradient"></div>
      </div>
    </div>
  );
};

export { Chat };
