import { api } from "@/config/api";
import type { BattlePlayerMode } from "@/features/battles/constants";
import { BattleMode } from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  CaseWithSkinsInterface,
  CreateBattleCaseInterface,
  OpenCaseResponse,
} from "@/features/battles/types";
import type { APIResponse } from "@/types/api";

const getCases = async () => {
  return (await api.get<APIResponse<CaseWithSkinsInterface[]>>("/case")).data;
};

const getCaseBySlug = async (slug: string) => {
  return (await api.get<APIResponse<CaseWithSkinsInterface>>(`/case/${slug}`))
    .data;
};

const getCaseById = async (caseId: string) => {
  return (
    await api.get<APIResponse<CaseWithSkinsInterface>>(`/case`, {
      params: { caseId },
    })
  ).data;
};

const getActiveBattles = async (sortBy?: string, sortType?: "asc" | "desc") => {
  try {
    return (
      await api.get<APIResponse<CaseBattleInterface[]>>("/case/battles", {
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
      >("/case/battles/me", {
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

const getBattleHighlights = async () => {
  try {
    return (
      await api.get<APIResponse<CaseBattleInterface[]>>(
        "/case/battle/highlights",
      )
    ).data;
  } catch {
    return {
      success: false,
      data: [],
    };
  }
};

const getBattleWithId = async ({ id }: { id: string }) => {
  try {
    return (
      await api.get<APIResponse<CaseBattleInterface>>(`/case/battle/${id}`)
    ).data;
  } catch {
    return {
      success: false,
      data: null,
    };
  }
};

const openSoloCase = async ({
  caseId,
  amount,
  isGolden,
  isFastSpin,
}: {
  caseId: number;
  amount: number;
  isGolden: boolean;
  isFastSpin: boolean;
}) => {
  return (
    await api.post<APIResponse<OpenCaseResponse>>(`/case/open`, {
      caseId,
      amount,
      isGolden,
      isFastSpin,
    })
  ).data;
};

const openDemoCase = async ({
  caseId,
  amount,
  isGolden,
  isFastSpin,
}: {
  caseId: number;
  amount: number;
  isGolden: boolean;
  isFastSpin: boolean;
}) => {
  return (
    await api.post<APIResponse<OpenCaseResponse>>(`/case/open-demo`, {
      caseId,
      amount,
      isGolden,
      isFastSpin,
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
  isDiscounted,
  discountPercentage,
  fundedPercentage,
}: {
  cases: CreateBattleCaseInterface[];
  playerMode: BattlePlayerMode;
  mode: BattleMode;
  isGoldenSpin: boolean;
  isPrivate: boolean;
  isFunded: boolean;
  isFastSpin: boolean;
  isCrazy: boolean;
  isDiscounted: boolean;
  discountPercentage: number;
  fundedPercentage: number;
}) => {
  if (mode === BattleMode.TEAM) {
    mode = BattleMode.NORMAL;
  }
  if (isFunded) {
    return (
      await api.post<
        APIResponse<{
          id: string;
          transactionId: number;
          totalCost: number;
        }>
      >(`/case/battle/create-funded`, {
        cases,
        playerMode,
        mode,
        isGoldenSpin,
        isPrivate,
        isFastSpin,
        isCrazy,
        isFunded,
        percentFunded: fundedPercentage,
        percentPaid: isDiscounted ? discountPercentage : 1,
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
      >("/case/battle/create", {
        cases,
        playerMode,
        mode,
        isGoldenSpin,
        isPrivate,
        isFastSpin,
        isCrazy,
        percentPaid: isDiscounted ? discountPercentage : 1,
      })
    ).data;
  }
};

const joinBattle = async ({ id, seat }: { id: string; seat: number }) => {
  return (
    await api.post<APIResponse<CaseBattleInterface>>(`/case/battle/join`, {
      seat,
      id,
    })
  ).data;
};

const callBot = async ({ id, seat }: { id: string; seat?: number }) => {
  return (
    await api.post<APIResponse<CaseBattleInterface>>(`/case/battle/call-bot`, {
      seatIndex: seat,
      id,
    })
  ).data;
};

const cancelBattle = async (id: string) => {
  try {
    return (await api.delete<APIResponse<null>>(`/case/battle/${id}`)).data;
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
  getBattleHighlights,
  getBattleWithId,
  getCaseById,
  getCaseBySlug,
  getCases,
  getMeBattles,
  joinBattle,
  openDemoCase,
  openSoloCase,
};
