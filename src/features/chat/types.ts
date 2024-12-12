import type { IMinUser } from "@/features/user/types";

enum EChatRoom {
  HR = "HR",
  EN = "EN",
  RU = "RU",
  PR = "PR",
}

enum EMessageType {
  USER = "USER",
  SYSTEM = "SYSTEM",
  RAIN = "RAIN",
  USER_WON = "USER_WON",
}

interface IChatMessage {
  id: string;
  user: IMinUser;
  type: EMessageType;
  room: EChatRoom;
  message: string;
  createdAt: string;
  additionalData: AdditionalData[];
}

interface AdditionalData {
  participants?: number;
  prize?: number;
  game?: string;
  userId?: string;
}

export { EChatRoom, EMessageType };

export type { IChatMessage };
