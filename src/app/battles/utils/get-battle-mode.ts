import { BattleMode, BattlePlayerMode } from "@/features/battles/constants";
import type { CaseBattleInterface } from "@/features/battles/types";

const getBattleMode = (battle: CaseBattleInterface) => {
  const { battleMode, userMode } = battle;

  if (battleMode === BattleMode.JACKPOT) {
    return userMode === BattlePlayerMode.TWO_V_TWO ||
      userMode === BattlePlayerMode.THREE_V_THREE
      ? BattleMode.TEAM
      : BattleMode.NORMAL;
  }

  if (
    userMode === BattlePlayerMode.TWO_V_TWO ||
    userMode === BattlePlayerMode.THREE_V_THREE
  ) {
    return BattleMode.TEAM;
  }

  return battleMode === BattleMode.GROUP ? BattleMode.GROUP : BattleMode.NORMAL;
};

export { getBattleMode };
