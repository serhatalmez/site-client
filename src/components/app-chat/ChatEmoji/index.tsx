import Image from "next/image";

import { emojis } from "@/constants/emojis";
import type { IEmoji } from "@/types/emoji";

interface IChatEmojiProps {
  insertEmoji: (emoji: IEmoji) => void;
}

const ChatEmoji = ({ insertEmoji }: IChatEmojiProps) => {
  return (
    <div className="flex flex-wrap items-center justify-center w-full gap-2 p-[2px] border rounded-md border-gray-17 bg-gray-secondary backdrop-blur-sm bottom-16">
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
