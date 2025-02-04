// "use client";
// import React, {
//   createContext,
//   useCallback,
//   useContext,
//   useEffect,
//   useState,
// } from "react";
// import { useShallow } from "zustand/react/shallow";

// import type { IChatContextProps } from "@/contexts/ChatContext/types";
// import { useAppStore } from "@/features/app/store";
// import { getChatMessages, sendChatMessage } from "@/features/chat/domain";
// import type { IChatMessage } from "@/features/chat/types";
// import { EChatRoom } from "@/features/chat/types";
// import { blockUser } from "@/features/user/domain";
// import { tipUser } from "@/features/wallet/domain";
// import { useSocket } from "@/hooks/useSocket";

// const ChatContext = createContext<IChatContextProps | null>(null);

// export const ChatContextProvider: React.FC<{ children: React.ReactNode }> = ({
//   children,
// }) => {
//   const [messages, setMessages] = useState<IChatMessage[]>([]);
//   const [currentRoom, setCurrentRoom] = useState<EChatRoom>(EChatRoom.EN);
//   const [inputContent, setInputContent] = useState("");

//   const { setOnlines } = useAppStore(
//     useShallow((state) => ({
//       setOnlines: state.setOnlines,
//     })),
//   );

//   const handleNewMessage = (message: IChatMessage) => {
//     setMessages((prevMessages) => [...prevMessages, message]);
//   };

//   const handleOnlineCount = (count: number) => {
//     setOnlines({ chat: count });
//   };

//   // useSocket({
//   //   emit: "join_room:chat",
//   // });

//   useSocket({
//     event: "chat:newMessage",
//     handler: handleNewMessage,
//   });

//   useSocket({
//     event: "chat:onlineCount",
//     handler: handleOnlineCount,
//   });

//   useSocket({
//     emit: "rain:getLastInfo",
//   });

//   useEffect(() => {
//     getChatMessages(currentRoom).then(({ data }) => {
//       setMessages(data);
//     });
//   }, [currentRoom]);

//   const onSendMessage = useCallback(
//     (message: string) => {
//       sendChatMessage(currentRoom, message).then(() => {
//         setInputContent("");
//       });
//     },
//     [currentRoom],
//   );

//   const onTipUser = (amount: number, userId: string) => {
//     tipUser(amount, userId);
//   };

//   const onBlockUser = (userId: string) => {
//     blockUser(userId);
//   };

//   return (
//     <ChatContext.Provider
//       value={
//         {
//           // messages,
//           // currentRoom,
//           // inputContent,
//           // setCurrentRoom,
//           // setInputContent,
//           // onSendMessage,
//           // onTipUser,
//           // onBlockUser,
//         }
//       }
//     >
//       {children}
//     </ChatContext.Provider>
//   );
// };

// export const useChatContext = (): IChatContextProps => {
//   return useContext(ChatContext) as IChatContextProps;
// };
