import React from "react";
import Image from "next/image";

import "@/components/Sidebar/Chat/ChatMessage/ChatMessage.scss";

const roleToColor = (role: string) => {
  return role === "ADMIN" ? "#f00" : "#000";
};

const getLevelByExp = (xp: number) => {
  return Math.floor(xp / 100);
};

const ChatMessage = ({ message, onUserClick }: ChatMessageProps) => {
  const handleUserClick = () => {
    if (message.type === "USER" && message.user && onUserClick) {
      onUserClick(message.user);
    }
  };

  return (
    <div className="scoped-class-app-sidechat-chat-message">
      <div className="user-avatar mr-3" onClick={handleUserClick}>
        {message.type === "SYS" ? (
          <span className="sys-avatar">
            <i className="fas fa-exclamation-circle"></i>
          </span>
        ) : (
          <Image
            src={
              message.user?.avatar || "/assets/img/app/sidebar/chat/avatar.png"
            }
            alt="User Avatar"
            width={16}
            height={16}
          />
        )}
      </div>
      <div className="message-content">
        <div className="user-name" onClick={handleUserClick}>
          {message.type === "USER" && message.user && (
            <>
              {["MODERATOR", "ADMIN"].includes(message.user.role) ? (
                <Image
                  className="user-badge"
                  src={
                    message.user.role === "ADMIN"
                      ? "/assets/img/app/sidebar/chat/icon-owner.png"
                      : "/assets/img/app/sidebar/chat/icon-mod.png"
                  }
                  width={16}
                  height={16}
                  alt="User Badge"
                />
              ) : (
                <div className="user-levelArea">
                  Level: {getLevelByExp(message.user.xp || 0)}
                </div>
              )}
              <span style={{ color: roleToColor(message.user.role) }}>
                {message.user.displayName}
              </span>
            </>
          )}
          {message.type === "SYS" && <span>### System ###</span>}
        </div>
        <div className="saying-container">
          <div className="saying">{message.content}</div>
        </div>
      </div>
    </div>
  );
};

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

interface ChatMessageProps {
  message: Message;
  onUserClick?: (user: User) => void;
}

export { ChatMessage };
