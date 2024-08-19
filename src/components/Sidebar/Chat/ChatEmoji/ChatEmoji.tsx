import Image from "next/image";

import { IEmoji } from "@/types/Emoji";

import "@/components/Sidebar/Chat/ChatEmoji/ChatEmoji.scss";

const ChatEmoji = ({ active, emojis, insertEmoji }: ChatEmojiProps) => {
  return (
    <div
      className={`scoped-class-app-sidechat-chat-emojis ${
        active ? "active" : ""
      }`}
    >
      {emojis.map((emoji, index) => (
        <Image
          src={`assets/img/app/sidebar/chat/emojis/${emoji.path}`}
          key={`emoji-${index}`}
          onClick={() => insertEmoji(emoji.key)}
          alt={""}
          width={24}
          height={24}
        />
      ))}
    </div>
  );
};

interface ChatEmojiProps {
  active: boolean;
  emojis: IEmoji[];
  insertEmoji: (emoji: string) => void;
}

export { ChatEmoji };
