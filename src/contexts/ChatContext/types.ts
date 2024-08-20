import { EChatRoom, IChatMessage } from "@/features/chat/types";

interface IChatContextProps {
  messages: IChatMessage[];
  currentRoom: EChatRoom;
  isEmojisOpen: boolean;
  inputContent: string;
  setCurrentRoom: (room: EChatRoom) => void;
  setInputContent: (content: string) => void;
  setIsEmojisOpen: (isOpen: boolean) => void;
  onSendMessage: (message: string) => void;
}

export type { IChatContextProps };
