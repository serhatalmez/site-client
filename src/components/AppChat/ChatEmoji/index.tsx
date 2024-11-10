import Image from "next/image";

import { emojis } from "@/constants/emojis";
import type { IEmoji } from "@/types/emoji";

interface IChatEmojiProps {
  insertEmoji: (emoji: IEmoji) => void;
}

const ChatEmoji = ({ insertEmoji }: IChatEmojiProps) => {
  return (
    <div className="fixed bottom-14 flex w-[230px] flex-wrap gap-2 bg-dark-main/70 backdrop-blur-sm border-t border-gray-17 pt-2">
      {emojis.map((emoji, index) => (
        <Image
          src={`/assets/img/app/sidebar/chat/emojis/${emoji.path}`}
          key={`emoji-${index}`}
          className="duration-300 ease-in-out cursor-pointer hover:rotate-6 hover:scale-110"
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
