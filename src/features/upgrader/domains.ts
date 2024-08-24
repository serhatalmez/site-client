import { api } from "@/config/api";
import { APIResponse } from "@/types/api";
import { IUpgrader } from "@/features/upgrader/types";
import { IRollType } from "./types";

const playUpgrader = async (
  amount: number,
  skinNames: string[],
  rollType: IRollType,
  fastAnimation: boolean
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
