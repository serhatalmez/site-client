import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";
import { ChatInput } from "@/components/app-sidebar/Chat/ChatInput";
import { ChatMessage } from "@/components/app-sidebar/Chat/ChatMessage/ChatMessage";
import { ChatRain } from "@/components/app-sidebar/Chat/ChatRain/ChatRain";
import { ChatEmoji } from "@/components/app-sidebar/Chat/ChatEmoji/ChatEmoji";
import { IEmoji } from "@/types/emoji";
import "@/components/Sidebar/Chat/Chat.scss";
import { useChatContext } from "@/contexts/ChatContext/ChatContext";
import { useAppContext } from "@/contexts/AppContext";
import { useRainContext } from "@/contexts/RainContext/RainContext";
import { useSocketContext } from "@/contexts/SocketContext";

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
    [rain, onJoinRain, onTipRain]
  );

  return (
    <div className="chat">
      <div className="wrap">
        <div className="chat-container bg-dark-secondary">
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

        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-gold/5 to-transparent"></div>
      </div>
    </div>
  );
};

export { Chat };
