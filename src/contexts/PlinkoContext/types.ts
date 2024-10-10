import { Ball } from "@/app/plinko/components/types/Ball";
import { EPlinkoMode } from "@/features/plinko/constants";
import { IBetResponse, IRoundResponse } from "@/features/plinko/types";

type RowCount = 8 | 10 | 12 | 14 | 16;

interface IPlinkoContextProps {
  bet: IBetResponse | null;
  hashedServerSeed: string;
  history: IRoundResponse[];
  balls: Ball[];
  setBalls: React.Dispatch<React.SetStateAction<Ball[]>>;
  betAmount: number;
  setBetAmount: (amount: number) => void;
  rows: RowCount;
  setRows: (row: RowCount) => void;
  mode: EPlinkoMode;
  setMode: (mode: EPlinkoMode) => void;
  placeBet: () => Promise<IBetResponse>;
}

export type { IPlinkoContextProps, RowCount };
