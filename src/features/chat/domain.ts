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

export { getChatMessages, sendChatMessage };
