import NormalIcon from "@/assets/icons/normal.svg";
import CursedIcon from "@/assets/icons/cursed.svg";
import GroupIcon from "@/assets/icons/group.svg";

enum EBattlePlayerMode {
  "ONE_V_ONE" = "ONE_V_ONE",
  "ONE_V_ONE_V_ONE" = "ONE_V_ONE_V_ONE",
  "ONE_V_ONE_V_ONE_V_ONE" = "ONE_V_ONE_V_ONE_V_ONE",
  "TWO_V_TWO" = "TWO_V_TWO",
}

enum EBattleMode {
  "NORMAL" = "NORMAL",
  "CURSED" = "CURSED",
  "GROUP" = "GROUP",
}

const BattlePlayerModeTexts = {
  [EBattlePlayerMode.ONE_V_ONE]: "1v1",
  [EBattlePlayerMode.ONE_V_ONE_V_ONE]: "1v1v1",
  [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: "1v1v1v1",
  [EBattlePlayerMode.TWO_V_TWO]: "2v2",
};

const BattleModeTexts = {
  [EBattleMode.NORMAL]: "Normal",
  [EBattleMode.CURSED]: "Cursed",
  [EBattleMode.GROUP]: "Group",
};

const BattleModeIcons = {
  [EBattleMode.NORMAL]: NormalIcon,
  [EBattleMode.CURSED]: CursedIcon,
  [EBattleMode.GROUP]: GroupIcon,
};

export {
  EBattlePlayerMode,
  EBattleMode,
  BattlePlayerModeTexts,
  BattleModeTexts,
  BattleModeIcons,
};
