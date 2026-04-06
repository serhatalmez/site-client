import type {
  BattleMode,
  BattlePlayerMode,
} from "@/features/battles/constants";
import type { MinUser } from "@/features/user/types";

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
  id: number;
  type: EMessageType;
  room: EChatRoom;
  createdAt: string;
  user?: MinUser;
};

type IChatMessage =
  | (IChatMessageBase & {
      type: EMessageType.USER;
      user: MinUser;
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
          user: MinUser;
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
      battleId: string;
      userMode: BattlePlayerMode;
      battleMode: BattleMode;
      casesCount: number;
      joinCost: number;
    }
  | {
      type: "BIG_WIN";
      game: {
        id?: number | string;
        redirectTo?: string | null;
        type: GameType;
        caseName?: string;
      };
      users: MinUser[];
      prize: number;
    };

type EmbeddedBattleSummary = {
  userMode: BattlePlayerMode;
  gameMode: BattleMode;
  joinCost: number;
  casesCount: number;
};

export { EChatRoom, EMessageType };

export type {
  EmbeddedBattleSummary,
  GameType,
  IChatMessage,
  MessageAdditionalData,
};
