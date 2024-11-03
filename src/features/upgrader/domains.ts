import { api } from "@/config/api";
import type { IRollType, IUpgrader } from "@/features/upgrader/types";
import type { APIResponse } from "@/types/api";

const playUpgrader = async (
  amount: number,
  skinNames: string[],
  rollType: IRollType,
  fastAnimation: boolean,
) => {
  return (
    await api.post<APIResponse<IUpgrader>>("upgrader/play", {
      amount,
      skinNames,
      rollType,
      fastAnimation,
    })
  ).data;
};

export { playUpgrader };
