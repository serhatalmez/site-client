import React, { useState } from "react";
import Image from "next/image";

import { EMessageType, IChatMessage } from "@/features/chat/types";

import { EUserRoles } from "@/features/user/types";

import "@/components/Sidebar/Chat/ChatMessage/ChatMessage.scss";
import { roleToColor } from "@/utils/roleToColor";
import { LevelArea } from "@/components/LevelArea";
import { getLevelFromXP } from "@/utils/level";

const ChatMessage = ({
  message,
  onUserClick,
  isMention,
  currentUserId,
}: ChatMessageProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const isCurrentUser = message.user?.id === currentUserId;
  const isActualMention = isMention && !isCurrentUser;

  const handleUserClick = (e: React.MouseEvent) => {
    if (isCurrentUser) return;
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  const handleOptionClick = (option: string) => {
    switch (option) {
      case "Block":
        console.log("Block user");
        break;
      case "Mention":
        console.log("Mention user");
        break;
      case "Tip":
        console.log("Tip user");
        break;
    }
    setIsExpanded(false);
  };

  return (
    <div
      className={`scoped-class-app-sidechat-chat-message ${isExpanded ? "selected" : ""} ${isActualMention ? "mention" : ""}`}
      onClick={handleUserClick}
    >
      <div className="user-avatar mr-3">
        {message.type === EMessageType.SYSTEM ? (
          <span className="sys-avatar">
            <i className="fas fa-exclamation-circle"></i>
          </span>
        ) : (
          <Image
            src={
              message.user?.avatar || "/assets/img/app/sidebar/chat/avatar.png"
            }
            alt="User Avatar"
            width={64}
            height={64}
          />
        )}
      </div>
      <div className="message-content">
        <div className="user-name" onClick={handleUserClick}>
          {message.type === EMessageType.USER && message.user && (
            <>
              {["MODERATOR", "ADMIN"].includes(message.user.role) ? (
                <Image
                  className="user-badge"
                  src={
                    message.user.role === EUserRoles.OWNER
                      ? "/assets/img/app/sidebar/chat/icon-owner.png"
                      : "/assets/img/app/sidebar/chat/icon-mod.png"
                  }
                  width={16}
                  height={16}
                  alt="User Badge"
                />
              ) : (
                <LevelArea level={getLevelFromXP(message.user.xp)} />
              )}
              <span style={{ color: roleToColor(message.user.role) }}>
                {message.user.displayName}
              </span>
            </>
          )}
          {message.type === EMessageType.SYSTEM && <span>### System ###</span>}
        </div>
        <div className="saying-container">
          <div className="saying">{message.message}</div>
        </div>
        {isExpanded && message.type === EMessageType.USER && (
          <div className="user-options">
            {["Block", "Mention", "Tip"].map((option) => (
              <button
                key={option}
                className="user-option-button"
                onClick={() => handleOptionClick(option)}
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

interface ChatMessageProps {
  message: IChatMessage;
  isMention?: boolean;
  onUserClick?: (user: string) => void;
  currentUserId: string;
}

export { ChatMessage };
