import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
  useCallback,
} from "react";
import { EChatRoom, IChatMessage } from "@/features/chat/types";
import { getChatMessages, sendChatMessage } from "@/features/chat/domain";
import { tipUser } from "@/features/wallet/domain";
import socket from "@/config/socket";
import { IChatContextProps } from "./types";
import { blockUser } from "@/features/user/domain";

const ChatContext = createContext<IChatContextProps | null>(null);

export const ChatContextProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [messages, setMessages] = useState<IChatMessage[]>([]);
  const [currentRoom, setCurrentRoom] = useState<EChatRoom>(EChatRoom.EN);
  const [isEmojisOpen, setIsEmojisOpen] = useState(false);
  const [inputContent, setInputContent] = useState("");

  useEffect(() => {
    const handleNewMessage = (message: IChatMessage) => {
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

  const onSendMessage = useCallback(
    (message: string) => {
      sendChatMessage(currentRoom, message).then(({ data }) => {
        setInputContent("");
        console.log(data);
      });
    },
    [currentRoom]
  );

  const onTipUser = useCallback((amount: number, userId: string) => {
    console.log("Tipping User");
    tipUser(amount, userId);
  }, []);

  const onBlockUser = useCallback((userId: string) => {
    console.log("Blocking User");
    blockUser(userId);
  }, []);

  const value = useMemo(
    () => ({
      messages,
      currentRoom,
      isEmojisOpen,
      inputContent,
      setCurrentRoom,
      setInputContent,
      setIsEmojisOpen,
      onSendMessage,
      onTipUser,
      onBlockUser,
    }),
    [
      messages,
      currentRoom,
      isEmojisOpen,
      inputContent,
      onSendMessage,
      onTipUser,
      onBlockUser,
    ]
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

export const useChatContext = (): IChatContextProps => {
  const context = useContext(ChatContext);
  if (context === null) {
    throw new Error("useChatContext must be used within a ChatContextProvider");
  }
  return context;
};
