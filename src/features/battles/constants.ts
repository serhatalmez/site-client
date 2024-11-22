import { Icons } from "@/constants/icons";

enum EBattlePlayerMode {
  "ONE_V_ONE" = "ONE_V_ONE",
  "ONE_V_ONE_V_ONE" = "ONE_V_ONE_V_ONE",
  "ONE_V_ONE_V_ONE_V_ONE" = "ONE_V_ONE_V_ONE_V_ONE",
  "TWO_V_TWO" = "TWO_V_TWO",
  // ONE_V_ONE_V_ONE_V_ONE,
}

enum EBattleMode {
  "NORMAL" = "NORMAL",
  "CURSED" = "CURSED",
  "GROUP" = "GROUP",
}

const BattlePlayerModeTexts = {
  [EBattlePlayerMode.ONE_V_ONE]: "2 Way",
  [EBattlePlayerMode.ONE_V_ONE_V_ONE]: "3 Way",
  [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: "4 Way",
  [EBattlePlayerMode.TWO_V_TWO]: "2 v 2",
};

const BattleModeTexts = {
  [EBattleMode.NORMAL]: "Normal",
  [EBattleMode.CURSED]: "Cursed",
  [EBattleMode.GROUP]: "Group",
};

const BattleModeIcons = {
  [EBattleMode.NORMAL]: Icons.BattleNormal,
  [EBattleMode.CURSED]: Icons.BattleCursed,
  [EBattleMode.GROUP]: Icons.BattleGroup,
};

export {
  BattleModeIcons,
  BattleModeTexts,
  BattlePlayerModeTexts,
  EBattleMode,
  EBattlePlayerMode,
};
