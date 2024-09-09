import { EPlinkoMode } from "@/features/plinko/constants";
import { IBetResponse } from "@/features/plinko/types";

interface IPlinkoContextProps {
  placeBet: (
    amount: number,
    rowCount: number,
    mode: EPlinkoMode
  ) => Promise<IBetResponse>;
}

export type { IPlinkoContextProps };
