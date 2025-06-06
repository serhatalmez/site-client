import type { GameHistory } from "@/app/provably-fair/page";
import { api } from "@/config/api";
import type { EBattlePlayerMode } from "@/features/battles/constants";
import { EBattleMode } from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  CaseSkinInterface,
  CaseWithSkinsInterface,
  CreateBattleCaseInterface,
  OpenCaseResponse,
} from "@/features/battles/types";
import type { APIResponse } from "@/types/api";

const getCases = async () => {
  return (await api.get<APIResponse<CaseWithSkinsInterface[]>>("/cases")).data;
};

const getActiveBattles = async (sortBy?: string, sortType?: "asc" | "desc") => {
  try {
    return (
      await api.get<APIResponse<CaseBattleInterface[]>>("/cases/battles", {
        params: { sortBy, sortType },
      })
    ).data;
  } catch {
    return {
      success: false,
      data: [],
    };
  }
};
const getMeBattles = async (
  page: number,
  limit: number,
  sortBy?: string,
  sortType?: "asc" | "desc",
) => {
  try {
    return (
      await api.get<
        APIResponse<{
          battles: CaseBattleInterface[];
          total: number;
        }>
      >("/cases/battles/me", {
        params: { page, limit, sortBy, sortType },
      })
    ).data;
  } catch {
    return {
      success: false,
      data: {
        battles: [],
        total: 0,
      },
    };
  }
};

const getBattleWithId = async (id: string) => {
  try {
    return (
      await api.get<APIResponse<CaseBattleInterface>>(`/cases/battle/${id}`)
    ).data;
  } catch {
    return {
      success: false,
      data: null,
    };
  }
};

const openSoloCase = async (
  caseId: number,
  amount: number,
  isGolden: boolean,
  isFastSpin: boolean,
) => {
  return (
    await api.post<APIResponse<OpenCaseResponse>>(`/cases/open`, {
      caseId,
      amount,
      isGolden,
      isFastSpin,
    })
  ).data;
};

const openDemoCase = async (caseId: number, amount: number) => {
  return (
    await api.post<APIResponse<CaseSkinInterface[]>>(`/cases/open-demo`, {
      caseId,
      amount,
    })
  ).data;
};

const createBattle = async ({
  cases,
  playerMode,
  mode,
  isGoldenSpin,
  isPrivate,
  isFunded,
  isFastSpin,
  isCrazy,
}: {
  cases: CreateBattleCaseInterface[];
  playerMode: EBattlePlayerMode;
  mode: EBattleMode;
  isGoldenSpin: boolean;
  isPrivate: boolean;
  isFunded: boolean;
  isFastSpin: boolean;
  isCrazy: boolean;
}) => {
  if (mode === EBattleMode.TEAM) {
    mode = EBattleMode.NORMAL;
  }
  if (isFunded) {
    return (
      await api.post<
        APIResponse<{
          id: string;
          transactionId: number;
          totalCost: number;
        }>
      >(`/cases/battle/create-funded`, {
        cases,
        playerMode,
        mode,
        isGoldenSpin,
        isPrivate,
        isFastSpin,
        isCrazy,
      })
    ).data;
  } else {
    return (
      await api.post<
        APIResponse<{
          id: string;
          transactionId: number;
          totalCost: number;
        }>
      >("/cases/battle/create", {
        cases,
        playerMode,
        mode,
        isGoldenSpin,
        isPrivate,
        isFastSpin,
        isCrazy,
      })
    ).data;
  }
};

const joinBattle = async ({ id, seat }: { id: string; seat: number }) => {
  return (
    await api.post<APIResponse<CaseBattleInterface>>(`/cases/battle/join`, {
      seat,
      id,
    })
  ).data;
};

const callBot = async ({ id, seat }: { id: string; seat: number }) => {
  return (
    await api.post<APIResponse<CaseBattleInterface>>(`/cases/battle/call-bot`, {
      seatIndex: seat,
      id,
    })
  ).data;
};

const getBattleHistory = async (page: number, limit: number) => {
  return (
    await api.get<APIResponse<GameHistory>>("/cases/battle/history", {
      params: { page, limit },
    })
  ).data;
};

const getCaseHistory = async (page: number, limit: number) => {
  return (
    await api.get<APIResponse<GameHistory>>("/cases/history", {
      params: { page, limit },
    })
  ).data;
};

const getCase = async (caseId: string) => {
  return (
    await api.get<APIResponse<CaseWithSkinsInterface>>(`/cases`, {
      params: { caseId },
    })
  ).data;
};

const cancelBattle = async (id: string) => {
  try {
    return (await api.delete<APIResponse<null>>(`/cases/battle/${id}`)).data;
  } catch {
    return {
      success: false,
      data: null,
    };
  }
};

export {
  callBot,
  cancelBattle,
  createBattle,
  getActiveBattles,
  getBattleHistory,
  getBattleWithId,
  getCase,
  getCaseHistory,
  getCases,
  getMeBattles,
  joinBattle,
  openDemoCase as openDemoCaseDomain,
  openSoloCase as openSoloCaseDomain,
};
