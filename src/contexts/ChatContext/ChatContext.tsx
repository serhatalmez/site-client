"use client";

import { createContext, use, useContext, useEffect, useState } from "react";

import { IChatContextProps } from "@/contexts/ChatContext/types";

import { EChatRoom, IChatMessage } from "@/features/chat/types";
import { getChatMessages, sendChatMessage } from "@/features/chat/domain";
import socket from "@/config/socket";

const ChatContext = createContext<IChatContextProps>({
  messages: [],
  currentRoom: EChatRoom.EN,
  isEmojisOpen: false,
  inputContent: "",
  setCurrentRoom: () => {},
  setInputContent: () => {},
  setIsEmojisOpen: () => {},
  onSendMessage: () => {},
});

const ChatContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [messages, setMessages] = useState<IChatMessage[]>([]);
  const [currentRoom, setCurrentRoom] = useState<EChatRoom>(EChatRoom.EN);
  const [isEmojisOpen, setIsEmojisOpen] = useState(false);
  const [inputContent, setInputContent] = useState("");

  useEffect(() => {
    const handleNewMessage = (message: IChatMessage) => {
      console.log(message);

      setMessages((prevMessages) => [...prevMessages, message]);
    };

    socket.on("chat:newMessage", handleNewMessage);

    return () => {
      socket.off("chat:newMessage", handleNewMessage);
    };
  }, []);

  useEffect(() => {
    getChatMessages(currentRoom).then(({ data }) => {
      setMessages(data);
    });
  }, [currentRoom]);

  const onSendMessage = (message: string) => {
    sendChatMessage(currentRoom, message).then(({ data }) => {
      setInputContent("");
      console.log(data);
    });
  };

  return (
    <ChatContext.Provider
      value={{
        messages,
        currentRoom,
        isEmojisOpen,
        inputContent,
        setInputContent,
        setIsEmojisOpen,
        onSendMessage,
        setCurrentRoom,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

const useChatContext = () => {
  return useContext(ChatContext) as Required<IChatContextProps>;
};

export { ChatContext, ChatContextProvider, useChatContext };
