import { api } from "@/config/api";
import type { APIResponse } from "@/types/api";

import type {
  UpgraderBet,
  UpgraderBetResponseInterface,
  UpgraderSkinInterface,
} from "./types";

const getUpgraderSkins = async () => {
  try {
    return (
      await api.get<APIResponse<UpgraderSkinInterface[]>>("/upgrader/skins")
    ).data;
  } catch {
    return {
      success: false,
      data: null,
    };
  }
};

const placeUpgraderBet = async (bet: UpgraderBet) => {
  return (
    await api.post<APIResponse<UpgraderBetResponseInterface>>(
      "/upgrader/place-bet",
      bet,
    )
  ).data;
};

export { getUpgraderSkins, placeUpgraderBet };
