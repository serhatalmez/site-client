import Image from "next/image";

import { emojis } from "@/constants/emojis";
import type { IEmoji } from "@/types/emoji";

interface IChatEmojiProps {
  insertEmoji: (emoji: IEmoji) => void;
}

const ChatEmoji = ({ insertEmoji }: IChatEmojiProps) => {
  return (
    <div className="scoped-class-app-sidechat-chat-emojis active">
      {emojis.map((emoji, index) => (
        <Image
          src={`/assets/img/app/sidebar/chat/emojis/${emoji.path}`}
          key={`emoji-${index}`}
          onClick={() => insertEmoji(emoji)}
          alt=""
          width={24}
          height={24}
        />
      ))}
    </div>
  );
};

export { ChatEmoji };
