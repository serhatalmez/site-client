import { EPlinkoMode } from "@/features/plinko/constants";
import {
  IBetResponse,
  IRoundResponse,
  IUserLastRoundsResponse,
} from "@/features/plinko/types";
import { SetStateAction } from "react";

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
