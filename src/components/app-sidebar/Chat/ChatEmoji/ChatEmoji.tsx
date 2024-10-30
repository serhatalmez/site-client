import Image from "next/image";

import { IEmoji } from "@/types/emoji";
import { emojis } from "@/constants/emojis";
import "@/components/Sidebar/Chat/ChatEmoji/ChatEmoji.scss";

interface IChatEmojiProps {
  insertEmoji: (emoji: IEmoji) => void;
}

const ChatEmoji = ({ insertEmoji }: IChatEmojiProps) => {


  return (
    <div className={`scoped-class-app-sidechat-chat-emojis active`}>
      {emojis.map((emoji, index) => (
        <Image
          src={`/assets/img/app/sidebar/chat/emojis/${emoji.path}`}
          key={`emoji-${index}`}
          onClick={() => insertEmoji(emoji)}
          alt={""}
          width={24}
          height={24}
        />
      ))}
    </div>
  );
};

export { ChatEmoji };
