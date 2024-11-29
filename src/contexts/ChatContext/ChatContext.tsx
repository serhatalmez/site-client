"use client";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import type { IChatContextProps } from "@/contexts/ChatContext/types";
import { useSocketContext } from "@/contexts/SocketContext";
import { getChatMessages, sendChatMessage } from "@/features/chat/domain";
import type { IChatMessage } from "@/features/chat/types";
import { EChatRoom } from "@/features/chat/types";
import { blockUser } from "@/features/user/domain";
import { searchUser, tipUser } from "@/features/wallet/domain";

const ChatContext = createContext<IChatContextProps | null>(null);

export const ChatContextProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [messages, setMessages] = useState<IChatMessage[]>([]);
  const [currentRoom, setCurrentRoom] = useState<EChatRoom>(EChatRoom.EN);
  const [inputContent, setInputContent] = useState("");
  const [onlineCount, setOnlineCount] = useState(0);

  const { socket } = useSocketContext();

  useEffect(() => {
    const handleNewMessage = (message: IChatMessage) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    };

    const handleOnlineCount = (count: number) => {
      setOnlineCount(count);
    };

    socket.emit("chat:rain:getLastInfo");
    socket.emit("chat:onlineCount:getInfo");

    socket.on("chat:newMessage", handleNewMessage);
    socket.on("chat:onlineCount", handleOnlineCount);

    return () => {
      socket.off("chat:newMessage", handleNewMessage);
      socket.off("chat:onlineCount", handleOnlineCount);
    };
  }, [socket]);

  useEffect(() => {
    getChatMessages(currentRoom).then(({ data }) => {
      setMessages(data);
    });
  }, [currentRoom]);

  const onSendMessage = useCallback(
    (message: string) => {
      sendChatMessage(currentRoom, message).then(() => {
        setInputContent("");
      });
    },
    [currentRoom],
  );

  const onTipUser = (amount: number, userId: string) => {
    tipUser(amount, userId);
  };

  const onSearchUser = (usernameOrId: string) => {
    searchUser(usernameOrId);
  };

  const onBlockUser = (userId: string) => {
    blockUser(userId);
  };

  return (
    <ChatContext.Provider
      value={{
        messages,
        currentRoom,
        inputContent,
        setCurrentRoom,
        setInputContent,
        onSendMessage,
        onTipUser,
        onBlockUser,
        onlineCount,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChatContext = (): IChatContextProps => {
  return useContext(ChatContext) as IChatContextProps;
};
