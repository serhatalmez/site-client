import React from "react";
import Image from "next/image";

import {EMessageType, IChatMessage} from "@/features/chat/types";

import {EUserRoles} from "@/features/user/types";

import "@/components/Sidebar/Chat/ChatMessage/ChatMessage.scss";
import {roleToColor} from "@/utils/roleToColor";
import {LevelArea} from "@/components/LevelArea";

const getLevelByExp = (xp: number) => {
    return Math.floor(xp / 100);
};

const ChatMessage = ({message, onUserClick, key}: ChatMessageProps) => {
    const handleUserClick = () => {
        if (message.type === EMessageType.USER && message.user && onUserClick) {
            // onUserClick(message.user.displayName);
        }
    };

    return (
        <div className="scoped-class-app-sidechat-chat-message">
            <div className="user-avatar mr-3" onClick={handleUserClick}>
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
                        width={16}
                        height={16}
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
                                <LevelArea level={getLevelByExp(message.user.xp)}/>
                            )}
                            <span style={{color: roleToColor(message.user.role)}}>
                {message.user.displayName}
              </span>
                        </>
                    )}
                    {message.type === EMessageType.SYSTEM && <span>### System ###</span>}
                </div>
                <div className="saying-container">
                    <div className="saying">{message.message}</div>
                </div>
            </div>
        </div>
    );
};

interface ChatMessageProps {
    message: IChatMessage,
    onUserClick?: (user: string) => void,
    key?: string
}

export {ChatMessage};
