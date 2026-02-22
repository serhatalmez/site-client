import axios from "axios";

import { api } from "@/config/api";
import type { EChatRoom, IChatMessage } from "@/features/chat/types";
import type { APIResponse } from "@/types/api";

const getChatMessages = async (room: EChatRoom) => {
  return (await api.get<APIResponse<IChatMessage[]>>(`/chat/${room}`)).data;
};

const sendChatMessage = async ({
  room,
  message,
}: {
  room: EChatRoom;
  message: string;
}) => {
  return api.post<APIResponse<IChatMessage>>(`/chat`, {
    type: "message",
    room,
    message,
  });
};

const hideChatMessage = async (messageId: number) => {
  await axios.patch(
    `https://rainabuse-api.csgodiamonds.com/chat/${messageId}/hide`,
  );
};

export { getChatMessages, hideChatMessage, sendChatMessage };
