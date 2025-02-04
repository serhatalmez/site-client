import Image from "next/image";

import { emojis } from "@/constants/emojis";
import type { IEmoji } from "@/types/emoji";

interface IChatEmojiProps {
  insertEmoji: (emoji: IEmoji) => void;
}

const ChatEmoji = ({ insertEmoji }: IChatEmojiProps) => {
  return (
    <div className="flex w-full flex-wrap items-center justify-start gap-5 rounded bg-gray-secondary p-3 shadow-gray">
      {emojis.map((emoji, index) => (
        <Image
          src={`https://cdn.csgold.bet/assets/img/app/sidebar/chat/emojis/${emoji.path}`}
          key={`emoji-${index}`}
          className="cursor-pointer duration-300 ease-in-out hover:rotate-6 hover:scale-110"
          onClick={() => insertEmoji(emoji)}
          alt=""
          width={23}
          height={23}
        />
      ))}
    </div>
  );
};

export { ChatEmoji };
