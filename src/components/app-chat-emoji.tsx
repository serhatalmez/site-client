import Image from "next/image";

import { emojis } from "@/constants/emojis";
import type { IEmoji } from "@/types/emoji";

interface IChatEmojiProps {
  insertEmoji: (emoji: IEmoji) => void;
}

const ChatEmoji = ({ insertEmoji }: IChatEmojiProps) => {
  return (
    <div className="bottom-16 flex w-full flex-wrap items-center justify-center gap-2 rounded-md border border-gray-b bg-gray-secondary p-[2px] backdrop-blur-sm">
      {emojis.map((emoji, index) => (
        <Image
          src={`https://cdn.csgold.bet/assets/img/app/sidebar/chat/emojis/${emoji.path}`}
          key={`emoji-${index}`}
          className="cursor-pointer duration-300 ease-in-out hover:rotate-6 hover:scale-110"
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
