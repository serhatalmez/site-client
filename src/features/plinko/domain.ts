import { api } from "@/config/api";
import type { EPlinkoMode } from "@/features/plinko/constants";
import type {
  IBetResponse,
  IClaimPayout,
  IGetRoundResponse,
  IUserLastRoundsResponse,
} from "@/features/plinko/types";
import type { APIResponse } from "@/types/api";

const placeBet = async (
  amount: number,
  rowCount: number,
  mode: EPlinkoMode,
) => {
  return (
    await api.post<APIResponse<IBetResponse>>("plinko/place-bet", {
      amount,
      rowCount,
      mode,
    })
  ).data;
};

const getRound = async () => {
  return (await api.get<APIResponse<IGetRoundResponse>>("plinko/get-round"))
    .data;
};

const getLastRounds = async () => {
  return (
    await api.get<APIResponse<IUserLastRoundsResponse>>(
      "plinko/get-last-rounds",
    )
  ).data;
};

const claimPayout = async (serverSeed: string, publicSeed: string) => {
  return (
    await api.post<APIResponse<IClaimPayout>>("plinko/claim-payout", {
      serverSeed,
      publicSeed,
    })
  ).data;
};

// ! USED FOR SIMULATING SAVING SIMULATED BALLS
// const saveRound = async (
//   x: number,
//   y: number,
//   rows: number,
//   payoutIndex: number
// ) => {
//   return (
//     await api.post<APIResponse<{ yes: boolean }>>("plinko/save-round", {
//       x,
//       y,
//       rows,
//       payoutIndex,
//     })
//   ).data;
// };

export { claimPayout, getLastRounds, getRound, placeBet };
