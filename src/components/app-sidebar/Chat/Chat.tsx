import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { ChatEmoji } from "@/components/app-sidebar/Chat/ChatEmoji/ChatEmoji";
import { ChatInput } from "@/components/app-sidebar/Chat/ChatInput";
import { ChatMessage } from "@/components/app-sidebar/Chat/ChatMessage/ChatMessage";
import { ChatRain } from "@/components/app-sidebar/Chat/ChatRain/ChatRain";
import { useAppContext } from "@/contexts/AppContext";
import { useChatContext } from "@/contexts/ChatContext/ChatContext";
import { useRainContext } from "@/contexts/RainContext/RainContext";
import { useSocketContext } from "@/contexts/SocketContext";
import type { IEmoji } from "@/types/emoji";

const Chat = () => {
  const { socket } = useSocketContext();

  const { messages, isEmojisOpen, onSendMessage } = useChatContext();
  const { rain, onJoinRain, onTipRain } = useRainContext();
  const [isPaused, setIsPaused] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const { me } = useAppContext();
  const [inputContent, setInputContent] = useState("");
  const [mentionedUser, setMentionedUser] = useState<string | null>(null);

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

  const handleEmojiInsert = useCallback((emoji: IEmoji) => {
    setInputContent((prevContent) => `${prevContent} :${emoji.key}: `);
  }, []);

  const MemoizedChatRain = useMemo(
    () => (
      <ChatRain rain={rain} onJoinRain={onJoinRain} onTipRain={onTipRain} />
    ),
    [rain, onJoinRain, onTipRain],
  );

  return (
    <div className="chat">
      <div className="wrap">
        <div className="chat-container bg-dark-secondary">
          <div
            id="chatMessages"
            className="messages p-3"
            ref={chatContainerRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {messages.map((message, i) => {
              const isMention = message.message.includes(
                `@${me?.displayName || ""}`,
              );
              return (
                <React.Fragment key={`message-${i}`}>
                  <ChatMessage
                    message={message}
                    isMention={isMention}
                    currentUserId={me?.id || ""}
                    onMention={handleMention}
                  />
                </React.Fragment>
              );
            })}
          </div>

          {MemoizedChatRain}

          {isEmojisOpen && <ChatEmoji insertEmoji={handleEmojiInsert} />}

          <ChatInput
            inputContent={inputContent}
            onInputChange={handleInputChange}
            onSendMessage={handleSendMessage}
            mentionedUser={mentionedUser}
          />
        </div>

        <div className="from-gold/5 absolute inset-x-0 top-0 h-24 bg-gradient-to-b to-transparent" />
      </div>
    </div>
  );
};

export { Chat };
