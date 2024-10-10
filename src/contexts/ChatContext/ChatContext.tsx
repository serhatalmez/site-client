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
import { IChatContextProps } from "./types";
import { blockUser } from "@/features/user/domain";
import { useSocketContext } from "@/contexts/SocketContext/SocketContext";

const ChatContext = createContext<IChatContextProps | null>(null);

export const ChatContextProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [messages, setMessages] = useState<IChatMessage[]>([]);
  const [currentRoom, setCurrentRoom] = useState<EChatRoom>(EChatRoom.EN);
  const [isEmojisOpen, setIsEmojisOpen] = useState(false);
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

    socket.on("chat:newMessage", handleNewMessage);
    socket.on("chat:onlineCount", handleOnlineCount);

    return () => {
      socket.off("chat:newMessage", handleNewMessage);
      socket.off("chat:onlineCount", handleOnlineCount);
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

  return (
    <ChatContext.Provider
      value={{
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
        onlineCount,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChatContext = (): IChatContextProps => {
  const context = useContext(ChatContext);
  if (context === null) {
    throw new Error("useChatContext must be used within a ChatContextProvider");
  }
  return context;
};
