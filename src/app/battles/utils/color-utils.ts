import {
  BattleTeamColors,
  EBattlePlayerMode,
} from "@/features/battles/constants";

export const getPriceColor = (playerMode: EBattlePlayerMode, seat: number) => {
  if (!playerMode) return "";

  if (playerMode === EBattlePlayerMode.TWO_V_TWO) {
    return seat < 2
      ? "bg-[#25392E] text-green-1"
      : "bg-[#463124] text-[#FF9640]";
  }

  if (playerMode === EBattlePlayerMode.THREE_V_THREE) {
    return seat < 3
      ? "bg-[#25392E] text-green-1"
      : "bg-[#463124] text-[#FF9640]";
  }

  switch (seat) {
    case 0:
      return "bg-[#25392E] text-green-1";
    case 1:
      return "bg-[#463124] text-[#FF9640]";
    case 2:
      return "bg-[#38325A] text-purple-2";
    case 3:
      return "bg-red-4 text-red-2";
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

export const getPlayerModeTileColor = (
  playerMode: EBattlePlayerMode,
  seat: number,
) => {
  if (!playerMode) return "";

  if (playerMode === EBattlePlayerMode.TWO_V_TWO) {
    return seat < 2 ? "text-[#33FF61]" : "text-[#FFC91A]";
  }

  if (playerMode === EBattlePlayerMode.THREE_V_THREE) {
    return seat < 3 ? "text-[#33FF61]" : "text-[#FFC91A]";
  }

  switch (seat) {
    case 0:
      return "text-[#33FF61]";
    case 1:
      return "text-[#FFC91A]";
    case 2:
      return "text-[#6B39FF]";
    case 3:
      return "text-[#FF8433]";
    default:
      return "text-[#FFC91A]";
  }
};
