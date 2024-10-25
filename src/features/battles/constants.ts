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
  [EBattleMode.NORMAL]: "/assets/img/games/battles/normal.svg",
  [EBattleMode.CURSED]: "/assets/img/games/battles/cursed.svg",
  [EBattleMode.GROUP]: "/assets/img/games/battles/group.svg",
};

export {
  EBattlePlayerMode,
  EBattleMode,
  BattlePlayerModeTexts,
  BattleModeTexts,
  BattleModeIcons,
};
