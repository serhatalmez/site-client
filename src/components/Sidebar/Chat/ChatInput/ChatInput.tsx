import Image from "next/image";
import React, { useState } from "react";

import "@/components/Sidebar/Chat/ChatInput/ChatInput.scss";
import { useAppContext } from "@/contexts/AppContext/AppContext";
import { useChatContext } from "@/contexts/ChatContext/ChatContext";
import { EChatRoom } from "@/features/chat/types";

const ChatInput = () => {
  const {
    inputContent,
    setInputContent,
    isEmojisOpen,
    setIsEmojisOpen,
    onSendMessage,
  } = useChatContext();

  const { me } = useAppContext();

  const handleSendMessage = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && inputContent.trim()) {
      onSendMessage(inputContent);
      setInputContent("");
    }
  };

  const handleToggleEmojis = () => {
    setIsEmojisOpen(!isEmojisOpen);
  };

  return (
    <div className="scoped-class-app-sidechat-chat-inputs">
      <button className="button">
        <div className="extras">
          <Image
            src="/assets/img/language/en.png"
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
          placeholder={me ? "Type your message here..." : "Login to chat"}
          value={inputContent}
          onChange={(e) => setInputContent(e.target.value)}
          onKeyDown={handleSendMessage}
          disabled={!me}
        />

        <Image
          src="/assets/img/app/sidebar/chat/emojis.svg"
          className={`icon-emojis ${!me ? "disabled" : ""}`}
          onClick={() => me && handleToggleEmojis()}
          alt="Toggle Emojis"
          width={24}
          height={24}
        />
      </div>
    </div>
  );
};

export { ChatInput };
