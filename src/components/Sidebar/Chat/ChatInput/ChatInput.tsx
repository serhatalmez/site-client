import Image from "next/image";
import React, { useEffect, useState } from "react";

import "@/components/Sidebar/Chat/ChatInput/ChatInput.scss";
import { useAppContext } from "@/contexts/AppContext/AppContext";
import { useChatContext } from "@/contexts/ChatContext/ChatContext";
import { EChatRoom } from "@/features/chat/types";
import DropdownIcon from "@/assets/icons/dropdown.svg";
import { Button } from "@/components/Button";

const ChatInput = () => {
  const [roomDropdownOpen, setRoomDropdownOpen] = useState(false);

  const {
    inputContent,
    setInputContent,
    isEmojisOpen,
    setIsEmojisOpen,
    currentRoom,
    setCurrentRoom,
    onSendMessage,
    onlineCount,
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

  const formatRoom = (room: string) => {
    return room === "EN"
      ? "English"
      : room === "HR"
      ? "Hungarian"
      : room === "RU"
      ? "Russian"
      : room === "PR"
      ? "Portuguese"
      : room;
  };

  useEffect(() => {
    console.log(currentRoom);
  }, [currentRoom]);

  return (
    <div className="scoped-class-app-sidechat-chat-inputs">
      <button
        className="button"
        onClick={() => setRoomDropdownOpen(!roomDropdownOpen)}
      >
        {roomDropdownOpen && (
          <div className="room-dropdown">
            {Object.values(EChatRoom).map((room) => (
              <div
                key={room}
                className={`room ${currentRoom === room ? "active" : ""}`}
                onClick={() => {
                  setCurrentRoom(EChatRoom[room as keyof typeof EChatRoom]);
                  setRoomDropdownOpen(false);
                }}
              >
                <Image
                  width={18}
                  height={18}
                  src={`/assets/lang/${room.toLowerCase()}.svg`}
                  alt={room}
                />
                {formatRoom(room)}
              </div>
            ))}
          </div>
        )}
        <div className={`extras ${roomDropdownOpen && "active"}`}>
          <Image
            className="flag"
            src={`/assets/lang/${currentRoom.toLowerCase()}.svg`}
            alt={currentRoom}
            width={18}
            height={18}
          />
          <span>{formatRoom(currentRoom)}</span>
          <div className="online">
            <div></div>
          </div>
          <span className="counter">{onlineCount}</span>
          <DropdownIcon />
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
