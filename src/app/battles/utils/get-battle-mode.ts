import { EBattleMode, EBattlePlayerMode } from "@/features/battles/constants";
import type { CaseBattleInterface } from "@/features/battles/types";

const getBattleMode = (battle: CaseBattleInterface) => {
  const { battleMode, userMode } = battle;

  if (battleMode === EBattleMode.JACKPOT) {
    return userMode === EBattlePlayerMode.TWO_V_TWO ||
      userMode === EBattlePlayerMode.THREE_V_THREE
      ? EBattleMode.TEAM
      : EBattleMode.NORMAL;
  }

  if (
    userMode === EBattlePlayerMode.TWO_V_TWO ||
    userMode === EBattlePlayerMode.THREE_V_THREE
  ) {
    return EBattleMode.TEAM;
  }

  return battleMode;
};

export { getBattleMode };
