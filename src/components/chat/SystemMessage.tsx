import React from "react";

import type { IChatMessage } from "@/features/chat/types";
import { EMessageType } from "@/features/chat/types";

import { MessageContent } from "./MessageContent";

interface SystemMessageProps {
  message: IChatMessage;
}

const SystemMessage: React.FC<SystemMessageProps> = React.memo(
  ({ message }) => {
    if (
      message.type !== EMessageType.SYSTEM ||
      message.additionalData.type !== "SYSTEM"
    ) {
      return null;
    }

    return (
      <div className="gold-stripe flex min-h-[50px] flex-col gap-1 px-2 pt-2">
        <span className="font-bold uppercase text-white/40">Announcement</span>
        <div className="flex flex-wrap gap-x-2 break-words">
          <MessageContent message={message} />
        </div>
      </div>
    );
  },
);

SystemMessage.displayName = "SystemMessage";

export { SystemMessage };
