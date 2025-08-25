import {
  BattleTeamColors,
  EBattlePlayerMode,
} from "@/features/battles/constants";

export const getPriceColor = (playerMode: EBattlePlayerMode, seat: number) => {
  if (!playerMode) return "";

  if (playerMode === EBattlePlayerMode.TWO_V_TWO) {
    return seat < 2
      ? "bg-green-2/20 text-green-2"
      : "bg-yellow-2/20 text-yellow-2";
  }

  if (playerMode === EBattlePlayerMode.THREE_V_THREE) {
    return seat < 3
      ? "bg-green-2/20 text-green-2"
      : "bg-yellow-2/20 text-yellow-2";
  }

  switch (seat) {
    case 0:
      return "bg-green-2/20 text-green-2";
    case 1:
      return "bg-yellow-2/20 text-yellow-2";
    case 2:
      return "bg-purple-1/20 text-purple-2";
    case 3:
      return "bg-red-2/20 text-red-2";
    default:
      return "";
  }
};

export const getPlayerModeColor = (
  playerMode: EBattlePlayerMode,
  seat: number,
) => {
  if (playerMode === EBattlePlayerMode.TWO_V_TWO) {
    return seat < 2 ? BattleTeamColors[0] : BattleTeamColors[1];
  }

  if (playerMode === EBattlePlayerMode.THREE_V_THREE) {
    return seat < 3 ? BattleTeamColors[0] : BattleTeamColors[1];
  }

  return BattleTeamColors[seat];
};

export const getPlayerModeTieStyles = (
  playerMode: EBattlePlayerMode,
  seat: number,
) => {
  if (!playerMode) return "";

  if (playerMode === EBattlePlayerMode.TWO_V_TWO) {
    return seat < 2 ? "bg-[#33FF61]" : "bg-[#FFC91A]";
  }

  if (playerMode === EBattlePlayerMode.THREE_V_THREE) {
    return seat < 3 ? "bg-[#33FF61]" : "bg-[#FFC91A]";
  }

  switch (seat) {
    case 0:
      return "bg-[#33FF61]";
    case 1:
      return "bg-[#FFC91A]";
    case 2:
      return "bg-[#6B39FF]";
    case 3:
      return "bg-[#FF8433]";
    default:
      return "";
  }
};
