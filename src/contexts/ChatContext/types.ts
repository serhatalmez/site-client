import { EChatRoom, IChatMessage } from "@/features/chat/types";

interface IRain {
  updatedPrize: number;
  updatedTimer: number;
}

interface IChatContextProps {
  messages: IChatMessage[];
  currentRoom: EChatRoom;
  isEmojisOpen: boolean;
  inputContent: string;
  rain: IRain;
  setCurrentRoom: (room: EChatRoom) => void;
  setInputContent: (content: string) => void;
  setIsEmojisOpen: (isOpen: boolean) => void;
  onSendMessage: (message: string) => void;
  onJoinRain: () => void;
  onTipRain: (amount: number) => void;
  onlineCount: number;
}

export type { IChatContextProps, IRain };
