import type {
  EBattleMode,
  EBattlePlayerMode,
} from "@/features/battles/constants";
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
}

type IChatMessageBase = {
  id: string;
  type: EMessageType;
  room: EChatRoom;
  createdAt: string;
  user?: IMinUser;
};

type IChatMessage =
  | (IChatMessageBase & {
      type: EMessageType.USER;
      user: IMinUser;
      message?: string;
      additionalData?: MessageAdditionalData;
    })
  | (IChatMessageBase & {
      type: EMessageType.SYSTEM | EMessageType.RAIN | EMessageType.BIG_WIN;
      additionalData: MessageAdditionalData;
    });

type GameType = "ROULETTE" | "CASE_BATTLES" | "PLINKO" | "CASES";

type MessageAdditionalData =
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
      type: "EMBEDDED_BATTLE";
      battleData: {
        battleID: string;
        userMode: EBattlePlayerMode;
        gameMode: EBattleMode;
        joinCost: number;
      };
    }
  | {
      type: "BIG_WIN";
      game: {
        id?: number | string;
        type: GameType;
        caseName?: string;
      };
      users: IMinUser[];
      prize: number;
    };

type EmbeddedBattleSummary = {
  userMode: EBattlePlayerMode;
  gameMode: EBattleMode;
  joinCost: number;
};

interface ChatEmbeddedBattleProps {
  url: string;
  summary: EmbeddedBattleSummary;
  message: string | undefined;
}

export { EChatRoom, EMessageType };

export type {
  ChatEmbeddedBattleProps,
  GameType,
  IChatMessage,
  MessageAdditionalData,
};
