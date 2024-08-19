import Image from "next/image";
import React, { useState } from "react";

import "@/components/Sidebar/Chat/ChatInput/ChatInput.scss";

const ChatInput = ({ onSendMessage, onToggleEmojis }: ChatInputProps) => {
  const [inputContent, setInputContent] = useState<string>("");
  const [emojisActive, setEmojisActive] = useState<boolean>(false);

  const handleSendMessage = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && inputContent.trim()) {
      onSendMessage(inputContent);
      setInputContent("");
    }
  };

  const handleToggleEmojis = () => {
    const newState = !emojisActive;
    setEmojisActive(newState);
    onToggleEmojis(newState);
  };

  return (
    <div className="scoped-class-app-sidechat-chat-inputs">
      <button className="button">
        <div className="extras">
          <Image
            src="/assets/img/language/uk.png"
            width={18}
            height={18}
            alt="English"
          />
          <span>english</span>
          <div className="online">
            <div></div>
          </div>
          <span className="counter">1,424</span>
        </div>
      </button>
      <div className="input-area">
        <input
          autoComplete="off"
          id="chatInputMessage"
          maxLength={180}
          type="text"
          placeholder="Type here..."
          value={inputContent}
          onChange={(e) => setInputContent(e.target.value)}
          onKeyDown={handleSendMessage}
        />
        <Image
          src="/assets/img/app/sidebar/chat/emojis.svg"
          className="icon-emojis"
          onClick={handleToggleEmojis}
          alt="Toggle Emojis"
          width={24}
          height={24}
        />
      </div>
    </div>
  );
};

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  onToggleEmojis: (active: boolean) => void;
}

export { ChatInput };
