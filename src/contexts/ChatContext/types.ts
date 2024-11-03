import type { EChatRoom, IChatMessage } from "@/features/chat/types";

interface IChatContextProps {
  messages: IChatMessage[];
  currentRoom: EChatRoom;
  isEmojisOpen: boolean;
  inputContent: string;
  onlineCount: number;
  setCurrentRoom: (room: EChatRoom) => void;
  setInputContent: (content: string) => void;
  setIsEmojisOpen: (isOpen: boolean) => void;
  onSendMessage: (message: string) => void;
  onTipUser: (amount: number, userId: string) => void;
  onBlockUser: (userId: string) => void;
}

export type { IChatContextProps };
