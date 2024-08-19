import { useState } from "react";

import { ChatInput } from "@/components/Sidebar/Chat/ChatInput";
import { ChatMessage } from "@/components/Sidebar/Chat/ChatMessage/ChatMessage";
import { ChatRain } from "@/components/Sidebar/Chat/ChatRain/ChatRain";
import { ChatEmoji } from "@/components/Sidebar/Chat/ChatEmoji/ChatEmoji";
import { IEmoji } from "@/types/Emoji";

import "@/components/Sidebar/Chat/Chat.scss";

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
  const [selectedChannel, setSelectedChannel] = useState<string>("");
  const [emojisActive, setEmojisActive] = useState<boolean>(false);
  const [channelMessages, setChannelMessages] = useState<Message[]>([]);
  const [emojis, setEmojis] = useState<IEmoji[]>([]);

  const onUserClick = (user: any) => {
    // Handle user click
  };

  const onRainActive = () => {
    // Handle rain active
  };

  const insertMessageToInput = (message: string) => {
    // Insert message to input
  };

  return (
    <div className="chat">
      <div className="wrap">
        <div className="chat-container">
          <div id="chatMessages" className="messages px-3 py-3">
            {channelMessages.map((message, i) => (
              <ChatMessage
                key={`message-${i}`}
                message={message}
                onUserClick={onUserClick}
              />
            ))}
          </div>

          <ChatRain />

          {emojisActive && (
            <ChatEmoji
              emojis={emojis}
              active={emojisActive}
              insertEmoji={(emoji) => insertMessageToInput(`${emoji} `)}
            />
          )}

          <ChatInput
            onSendMessage={(message) => insertMessageToInput(message)}
            onToggleEmojis={setEmojisActive}
          />
        </div>

        <div className="gradient"></div>
      </div>
    </div>
  );
};

export { Chat };
