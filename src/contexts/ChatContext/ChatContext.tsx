"use client";

import { createContext, use, useContext, useEffect, useState } from "react";

import { IChatContextProps } from "@/contexts/ChatContext/types";

import { EChatRoom, IChatMessage } from "@/features/chat/types";
import {
  getChatMessages,
  joinRain,
  sendChatMessage,
  tipRain,
} from "@/features/chat/domain";
import { useSocketContext } from "../SocketContext";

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
    updatedPrize: 0,
    updatedTimer: 0,
  },
  onJoinRain: () => {},
  onTipRain: (amount: number) => {},
  onlineCount: 0,
});

const ChatContextProvider = ({ children }: { children: React.ReactNode }) => {
  const { socket } = useSocketContext();

  const [messages, setMessages] = useState<IChatMessage[]>([]);
  const [currentRoom, setCurrentRoom] = useState<EChatRoom>(EChatRoom.EN);
  const [isEmojisOpen, setIsEmojisOpen] = useState(false);
  const [inputContent, setInputContent] = useState("");
  const [rain, setRain] = useState({ updatedPrize: 0, updatedTimer: 0 });
  const [onlineCount, setOnlineCount] = useState(0);

  useEffect(() => {
    const handleNewMessage = (message: IChatMessage) => {
      console.log(message);
      setMessages((prevMessages) => [...prevMessages, message]);
    };

    const handleNewRain = (rainUpdate: {
      updatedPrize: number;
      updatedTimer: number;
    }) => {
      setRain(rainUpdate);
    };

    const handleDrawRainWinners = (rainWinners: { winners: string[] }) => {
      console.log("Drawing Rain Winners");
      console.log(rainWinners);
    };

    const handleOnlineCount = (count: number) => {
      setOnlineCount(count);
    };

    socket.on("chat:rain:winners", handleDrawRainWinners);
    socket.on("chat:newMessage", handleNewMessage);
    socket.on("chat:rain:update", handleNewRain);
    socket.on("chat:onlineCount", handleOnlineCount);

    return () => {
      socket.off("chat:newMessage", handleNewMessage);
      socket.off("chat:rain:update", handleNewRain);
      socket.off("chat:rain:winners", handleDrawRainWinners);
      socket.off("chat:onlineCount", handleOnlineCount);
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

  const onTipRain = (amount: number) => {
    console.log("Tipping Rain");
    tipRain(amount);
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
        onTipRain,
        onlineCount,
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
