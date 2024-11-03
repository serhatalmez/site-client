import type { SetStateAction } from "react";

import type { EPlinkoMode } from "@/features/plinko/constants";
import type {
  IBetResponse,
  IRoundResponse,
  IUserLastRoundsResponse,
} from "@/features/plinko/types";

type RowCount = 8 | 10 | 12 | 14 | 16;

interface IPlinkoContextProps {
  bet: IBetResponse | null;
  hashedServerSeed: string;
  socialBalls: boolean;
  setSocialBalls: React.Dispatch<SetStateAction<boolean>>;
  updateUserHistory: (multiplier: number) => void;
  updateHistory: (round: IRoundResponse) => void;
  history: IRoundResponse[];
  userHistory: IUserLastRoundsResponse;
  betAmount: number;
  setBetAmount: (amount: number) => void;
  rows: RowCount;
  setRows: (row: RowCount) => void;
  mode: EPlinkoMode;
  socialBallRound: IRoundResponse | null;
  setMode: (mode: EPlinkoMode) => void;
  placeBet: () => Promise<IBetResponse>;
}

export type { IPlinkoContextProps, RowCount };
