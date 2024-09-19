"use client";

import { createContext, use, useContext, useEffect, useState } from "react";

import { IChatContextProps } from "@/contexts/ChatContext/types";

import { EChatRoom, IChatMessage } from "@/features/chat/types";
import {
  getChatMessages,
  joinRain,
  sendChatMessage,
} from "@/features/chat/domain";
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
  rain: {
    prize: 0,
    timer: 0,
  },
  onJoinRain: () => {},
});

const ChatContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [messages, setMessages] = useState<IChatMessage[]>([]);
  const [currentRoom, setCurrentRoom] = useState<EChatRoom>(EChatRoom.EN);
  const [isEmojisOpen, setIsEmojisOpen] = useState(false);
  const [inputContent, setInputContent] = useState("");
  const [rain, setRain] = useState({ prize: 0, timer: 0 });

  useEffect(() => {
    const handleNewMessage = (message: IChatMessage) => {
      console.log(message);
      setMessages((prevMessages) => [...prevMessages, message]);
    };

    const handleNewRain = (rainUpdate: { prize: number; timer: number }) => {
      setRain(rainUpdate);
    };

    socket.on("chat:newMessage", handleNewMessage);
    socket.on("chat:rain:update", handleNewRain);

    return () => {
      socket.off("chat:newMessage", handleNewMessage);
      socket.off("chat:rain:update", handleNewRain);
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

  const onJoinRain = () => {
    console.log("Joining Rain");
    joinRain();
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
        rain,
        onJoinRain,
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
