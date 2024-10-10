import React, { useState } from "react";
import Image from "next/image";
import { EMessageType, IChatMessage } from "@/features/chat/types";
import { EUserRoles } from "@/features/user/types";
import "@/components/Sidebar/Chat/ChatMessage/ChatMessage.scss";
import { roleToColor } from "@/utils/roleToColor";
import { LevelArea } from "@/components/LevelArea";
import { getLevelFromXP } from "@/utils/level";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { TipUser } from "@/components/Sidebar/Chat/TipUser";
import { BlockUser } from "@/components/Sidebar/Chat/BlockUser";

interface ChatMessageProps {
  message: IChatMessage;
  isMention?: boolean;
  currentUserId: string;
  onMention: (username: string) => void;
  onTipUser: (amount: number, userId: string) => void;
  onBlockUser: (userId: string) => void;
}

const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  isMention,
  currentUserId,
  onMention,
  onTipUser,
  onBlockUser,
}) => {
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
        toggleModal(EModalType.BLOCK_USER, "open");
        break;
      case "Mention":
        if (message.user && message.user.displayName) {
          onMention(message.user.displayName);
        }
        break;
      case "Tip":
        toggleModal(EModalType.TIP_USER, "open");
        break;
    }
    setIsExpanded(false);
  };
  const { toggleModal } = useModalContext();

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
              ) : null}
              <span
                className="displayname"
                style={{ color: roleToColor(message.user.role) }}
              >
                {message.user.displayName.toUpperCase()}
              </span>
              {!["MODERATOR", "ADMIN"].includes(message.user.role) && (
                <LevelArea level={getLevelFromXP(message.user.xp)} />
              )}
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
      <TipUser
        userName={message.user?.displayName || "User"}
        userId={message.user?.id || ""}
        onTipUser={onTipUser}
      />
      <BlockUser
        userName={message.user?.displayName || "User"}
        userId={message.user?.id || ""}
        onBlockUser={onBlockUser}
      />
    </div>
  );
};

export { ChatMessage };
