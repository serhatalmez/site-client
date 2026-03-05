import Image from "next/image";

import { emojis } from "@/features/chat/constants/emojis";
import type { IEmoji } from "@/types/emoji";

interface IChatEmojiProps {
  insertEmoji: (emoji: IEmoji) => void;
}

const ChatEmoji = ({ insertEmoji }: IChatEmojiProps) => {
  return (
    <div className="hide-scrollbar grid size-auto max-h-36 grid-cols-6 gap-3 overflow-x-hidden rounded-sm">
      {emojis.map((emoji, index) => (
        <div
          key={`emoji-${index}`}
          className="relative flex size-auto items-center justify-center rounded-full"
        >
          <Image
            src={`https://cdn.csgold.bet/assets/img/app/sidebar/chat/emojis/${emoji.path}`}
            key={`emoji-${index}`}
            className="cursor-pointer duration-300 ease-in-out hover:rotate-6 hover:scale-110"
            onClick={() => insertEmoji(emoji)}
            alt=""
            width={23}
            height={23}
          />
        </div>
      ))}
    </div>
  );
};

export { ChatEmoji };
