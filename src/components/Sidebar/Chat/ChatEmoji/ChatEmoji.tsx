import Image from "next/image";

import { IEmoji } from "@/types/emoji";

import "@/components/Sidebar/Chat/ChatEmoji/ChatEmoji.scss";

const ChatEmoji = () => {
  const Emojis = [
    {
      key: "smile",
      path: "smile.svg",
    },
  ];

  const insertEmoji = (emoji: string) => {};

  return (
    <div className={`scoped-class-app-sidechat-chat-emojis active`}>
      {Emojis.map((emoji, index) => (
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

export { ChatEmoji };
