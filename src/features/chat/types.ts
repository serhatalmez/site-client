import type { NotificationType } from "@/contexts/NotificationContext/types";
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
  BIG_WIN = "BIG_WIN",
  BIG_GAME = "BIG_GAME",
}

type IChatMessage = {
  id: string;
  type: EMessageType;
  room: EChatRoom;
  createdAt: string;
  user?: IMinUser;
} & (
  | {
      type: EMessageType.USER;
      user: IMinUser;
      message: string;
    }
  | {
      type:
        | EMessageType.SYSTEM
        | EMessageType.RAIN
        | EMessageType.BIG_WIN
        | EMessageType.BIG_GAME;
      additionalData: MessageAdditionalData;
    }
);

type GameType = "ROULETTE" | "CASE_BATTLES" | "COINFLIP" | "PLINKO" | "CASES";

type MessageAdditionalData =
  | {
      type: "SYSTEM";
      notificationType: NotificationType;
      message: string;
    }
  | ({
      type: "RAIN";
      tip: boolean;
    } & (
      | {
          tip: true;
          user: IMinUser;
          amount: number;
        }
      | {
          tip: false;
          participants: number;
          prize: number;
        }
    ))
  | {
      type: "BIG_WIN";
      game: {
        id?: number | string;
        type: GameType;
        caseName?: string;
      };
      users: IMinUser[];
      prize: number;
    }
  | {
      type: "BIG_GAME";
      id?: number | string;
      gameType: GameType;
      user: IMinUser;
    };

export { EChatRoom, EMessageType };

export type { GameType, IChatMessage, MessageAdditionalData };
