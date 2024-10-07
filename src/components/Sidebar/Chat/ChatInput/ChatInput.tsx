import Image from "next/image";
import React, { useEffect, useRef, forwardRef } from "react";

import "@/components/Sidebar/Chat/ChatInput/ChatInput.scss";
import { useAppContext } from "@/contexts/AppContext/AppContext";
import { useChatContext } from "@/contexts/ChatContext/ChatContext";
import { EChatRoom } from "@/features/chat/types";
import DropdownIcon from "@/assets/icons/dropdown.svg";

interface ChatInputProps {
  inputContent: string;
  onInputChange: (content: string) => void;
  onSendMessage: () => void;
  mentionedUser: string | null;
}

const ChatInput = forwardRef<HTMLInputElement, ChatInputProps>(
  ({ inputContent, onInputChange, onSendMessage, mentionedUser }, ref) => {
    const [roomDropdownOpen, setRoomDropdownOpen] = React.useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const mentionAddedRef = useRef(false);

    const { isEmojisOpen, setIsEmojisOpen, currentRoom, setCurrentRoom } =
      useChatContext();

    const { me } = useAppContext();

    useEffect(() => {
      if (mentionedUser && !mentionAddedRef.current) {
        const mentionText = `@${mentionedUser} `;
        if (!inputContent.includes(mentionText)) {
          const newValue = mentionText + inputContent;
          onInputChange(newValue);
          mentionAddedRef.current = true;

          if (inputRef.current) {
            inputRef.current.focus();
            inputRef.current.setSelectionRange(
              newValue.length,
              newValue.length
            );
          }
        }
      } else if (!mentionedUser) {
        mentionAddedRef.current = false;
      }
    }, [mentionedUser, inputContent, onInputChange]);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "Enter" && inputContent.trim()) {
        onSendMessage();
        mentionAddedRef.current = false;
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
            <span className="counter">1,424</span>
            <DropdownIcon />
          </div>
        </button>
        <div className="input-area">
          <input
            ref={inputRef}
            autoComplete="off"
            id="chatInputMessage"
            maxLength={180}
            type="text"
            placeholder={me ? "Type your message here..." : "Login to chat"}
            value={inputContent}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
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
  }
);

ChatInput.displayName = "ChatInput";

export { ChatInput };
