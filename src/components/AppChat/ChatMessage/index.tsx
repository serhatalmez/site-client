import React, { useState } from "react";
import Image from "next/image";
// EDIT THIS BEFORE PUSH
import { BlockUser } from "@/components/app-sidebar/Chat/BlockUser";
import { TipUser } from "@/components/app-sidebar/Chat/TipUser";
// NEEDS TO BE EDITED
import { LevelArea } from "@/components/LevelArea";
import { emojis } from "@/constants/emojis";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import type { IChatMessage } from "@/features/chat/types";
import { EMessageType } from "@/features/chat/types";
import type { IMinUser } from "@/features/user/types";
import { EUserRoles } from "@/features/user/types";
import { roleToColor } from "@/utils/roleToColor";
import { twMerge } from "tailwind-merge";

interface ChatMessageProps {
    message: IChatMessage;
    isMention?: boolean;
    currentUserId: string;
    onMention: (username: string) => void;
}

const ChatMessage: React.FC<ChatMessageProps> = ({
    message,
    isMention,
    currentUserId,
    onMention,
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
                toggleModal(EModalType.BLOCK_USER, "open", {
                    user: message.user as IMinUser,
                });
                break;
            case "Mention":
                if (message.user && message.user.displayName) {
                    onMention(message.user.displayName);
                }
                break;
            case "Tip":
                toggleModal(EModalType.TIP_USER, "open", {
                    user: message.user as IMinUser,
                });
                break;
            default:
                break;
        }
        setIsExpanded(false);
    };

    const { toggleModal } = useModalContext();

    const messageWithEmojis = message.message.replace(
        /:(\w+):/g,
        (match: any, emojiKey: any) => {
            const emoji = emojis.find((e) => e.key === emojiKey);
            if (!emoji) return match;
            return `<img src="/assets/img/app/sidebar/chat/emojis/${emoji.path}" alt="${emojiKey}" width="24" height="24" />`;
        },
    );

    return (
        <div
            className={twMerge(`py-4 px-4 cursor-pointer flex transition-all duration-300 ease-in-out w-full border-b border-b-gray-1a ${
                isExpanded ? "bg-opacity-10" : ""
            } ${isActualMention ? "bg-primary" : ""}`)}
            onClick={handleUserClick}
        >
            <div className="flex-grow">
                <div className="flex items-center gap-2 text-xs">
                    {message.type === EMessageType.SYSTEM ? (
                        <span className="text-4xl text-red-500">
                            <i className="fas fa-exclamation-circle" />
                        </span>
                    ) : (
                        <Image
                            src={
                                message.user?.avatar || "/assets/img/app/sidebar/chat/avatar.png"
                            }
                            alt="User Avatar"
                            width={32}
                            height={32}
                            className={`rounded-full ${
                                message.user?.role === EUserRoles.MODERATOR ||
                                message.user?.role === EUserRoles.ADMINISTRATOR ||
                                message.user?.role === EUserRoles.OWNER
                                    ? `border-2 border-${roleToColor(message.user.role)}`
                                    : ""
                            }`}
                        />
                    )}
                    {message.type === EMessageType.USER && message.user && (
                        <>
                            {["MODERATOR", "ADMINISTRATOR"].includes(message.user.role) ? (
                                <Image
                                    className="size-8"
                                    src={`/assets/img/app/sidebar/chat/${message.user.role.toLowerCase()}.svg`}
                                    width={16}
                                    height={16}
                                    alt="User Badge"
                                />
                            ) : null}
                            {["MODERATOR", "ADMINISTRATOR", "OWNER"].includes(
                                message.user.role,
                            ) && (
                                <span
                                    className={`font-bold text-xs tracking-wider mr-1 ${message.user.role.toLowerCase()}`}
                                    style={{ color: roleToColor(message.user.role) }}
                                >
                                    {message.user.role === "ADMINISTRATOR"
                                        ? "ADMIN"
                                        : message.user.role.toUpperCase()}
                                </span>
                            )}
                            <span className="mr-1 text-xs font-bold tracking-wider text-white">
                                {message.user.displayName.toUpperCase()}
                            </span>
                            {!["MODERATOR", "ADMINISTRATOR", "OWNER"].includes(
                                message.user.role,
                            ) && <LevelArea level={message.user.currentLevel.Level} />}
                        </>
                    )}
                    {message.type === EMessageType.SYSTEM && (
                        <span className="text-xs tracking-wider">### System ###</span>
                    )}
                </div>
                <div className="flex flex-wrap pt-1 text-sm text-gray-400">
                    <div
                        className="flex flex-wrap break-words gap-x-2"
                        dangerouslySetInnerHTML={{ __html: messageWithEmojis }}
                    />
                </div>
                {isExpanded && message.type === EMessageType.USER && (
                    <div className="flex flex-col items-start">
                        {["Block", "Mention", "Tip"].map((option) => (
                            <button
                                key={option}
                                className="text-xs text-gray-400 transition-colors duration-200 hover:text-red-500"
                                onClick={() => handleOptionClick(option)}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                )}
            </div>
            <TipUser />
            <BlockUser />
        </div>
    );
};

export { ChatMessage };