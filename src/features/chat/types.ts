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
}

interface IChatMessage {
  id: string;
  user: IMinUser;
  type: EMessageType;
  room: EChatRoom;
  message: string;
  createdAt: string;
}

export { EChatRoom, EMessageType };

export type { IChatMessage };
