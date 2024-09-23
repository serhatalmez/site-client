import { api } from "@/config/api";

import { EChatRoom, IChatMessage } from "@/features/chat/types";

import { APIResponse } from "@/types/api";

const getChatMessages = async (room: EChatRoom) => {
  return (await api.get<APIResponse<IChatMessage[]>>(`/chat/${room}`)).data;
};

const sendChatMessage = async (room: EChatRoom, message: string) => {
  return await api.post<IChatMessage>(`/chat/${room}`, { message });
};

const joinRain = async () => {
  return await api.post("/chat/rain/join");
};

const tipRain = async (amount: number) => {
  return await api.post("/chat/rain/tip", { amount });
};

export { getChatMessages, sendChatMessage, joinRain, tipRain };
