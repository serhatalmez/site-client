import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";
import { ChatInput } from "@/components/Sidebar/Chat/ChatInput";
import { ChatMessage } from "@/components/Sidebar/Chat/ChatMessage/ChatMessage";
import { ChatRain } from "@/components/Sidebar/Chat/ChatRain/ChatRain";
import { ChatEmoji } from "@/components/Sidebar/Chat/ChatEmoji/ChatEmoji";
import { IEmoji } from "@/types/emoji";
import "@/components/Sidebar/Chat/Chat.scss";
import { useChatContext } from "@/contexts/ChatContext/ChatContext";
import { useAppContext } from "@/contexts/AppContext";
import { useRainContext } from "@/contexts/RainContext/RainContext";
import { useSocketContext } from "@/contexts/SocketContext";

const Chat = () => {
  const { socket } = useSocketContext();

  const { messages, isEmojisOpen, onSendMessage, onTipUser, onBlockUser } =
    useChatContext();
  const { rain, onJoinRain, onTipRain } = useRainContext();
  const [isPaused, setIsPaused] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const { me } = useAppContext();
  const [inputContent, setInputContent] = useState("");
  const [mentionedUser, setMentionedUser] = useState<string | null>(null);

  useEffect(() => {
    socket.emit("chat:rain:getLastInfo");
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
                    isMention={isMention}
                    currentUserId={me?.id || ""}
                    onMention={handleMention}
                    onTipUser={onTipUser}
                    onBlockUser={onBlockUser}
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

        <div className="gradient"></div>
      </div>
    </div>
  );
};

export { Chat };
