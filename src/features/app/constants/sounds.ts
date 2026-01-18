const SOUND_KEYS = {
  WIN: "WIN",
  ROULETTE_TICK: "ROULETTE_TICK",
  BATTLES_CLICK: "BATTLES_CLICK",
  PLINKO_PAYOUT: "PLINKO_PAYOUT",
  GOLD_BAG: "GOLD_BAG",
  GOLD_SPIN: "GOLD_SPIN",
  RACE_COUNTDOWN: "RACE_COUNTDOWN",

  NEW_COUNTDOWN: "NEW_COUNTDOWN",
  PLAYER_JOIN: "PLAYER_JOIN",
  BATTLE_BOINK: "BATTLE_BOINK",
  BATTLE_ROUND_START: "BATTLE_ROUND_START",
  BATTLE_POSTGAME_START: "BATTLE_POSTGAME_START",
  BATTLE_ROUND_END: "BATTLE_ROUND_END",
  BATTLE_SPINNER_START: "BATTLE_SPINNER_START",

  BATTLE_POSTGAME_WIN: "BATTLE_POSTGAME_WIN",

  BATTLE_BAG_DROP: "BATTLE_BAG_DROP",

  WIN_HORN: "WIN_HORN",

  SPIN_SUBTLE: "SPIN_SUBTLE",

  SMALL_BASS_BOOM: "SMALL_BASS_BOOM",

  MINES_TILE_HOVER: "MINES_TILE_HOVER",
  MINES_TILE_CLICK: "MINES_TILE_CLICK",
  MINES_POSTGAME_WIN: "MINES_POSTGAME_WIN",

  MINES_TILE_REVEAL: "MINES_TILE_REVEAL",
  MINES_POSTGAME_BUST: "MINES_POSTGAME_BUST",

  UPGRADER_SPIN: "UPGRADER_SPIN",
  UPGRADER_SPARKLE: "UPGRADER_SPARKLE",
  BATTLE_BUTTON_CLICK: "BATTLE_BUTTON_CLICK",

  DICE_PLACE_BET: "DICE_PLACE_BET",
  DICE_ROLL_TICK: "DICE_ROLL_TICK",
  DICE_ROLL_TICK_SINGLE: "DICE_ROLL_TICK_SINGLE",
  DICE_SLIDER_TICK: "DICE_SLIDER_TICK",
  DICE_WIN: "DICE_WIN",
} as const;

const SOUND_PATHS = {
  [SOUND_KEYS.WIN]: "/sound/win.ogg",
  [SOUND_KEYS.ROULETTE_TICK]: "/sound/tick.ogg",
  [SOUND_KEYS.PLINKO_PAYOUT]: "/sound/payout.ogg",
  [SOUND_KEYS.GOLD_BAG]: "/sound/gold-bag.ogg",
  [SOUND_KEYS.GOLD_SPIN]: "/sound/battle/gold-spin-new-reverb.ogg",
  [SOUND_KEYS.RACE_COUNTDOWN]: "/sound/race-countdown2.ogg",
  [SOUND_KEYS.BATTLES_CLICK]: "/sound/battle/new-new-tick.ogg",

  [SOUND_KEYS.PLAYER_JOIN]: "/sound/battle/player-join.ogg",
  [SOUND_KEYS.NEW_COUNTDOWN]: "/sound/battle/new-countdown.ogg",
  [SOUND_KEYS.BATTLE_BOINK]: "/sound/battle/battle-boink.ogg",
  [SOUND_KEYS.BATTLE_POSTGAME_START]: "/sound/battle/battle-postgame-start.ogg",
  [SOUND_KEYS.BATTLE_ROUND_END]: "/sound/battle/battle-round-end.ogg",
  [SOUND_KEYS.BATTLE_BUTTON_CLICK]: "/sound/battle/BUTTON_BATTLES.ogg",
  [SOUND_KEYS.BATTLE_SPINNER_START]: "/sound/battle/battle-spinner-start.ogg",

  [SOUND_KEYS.BATTLE_POSTGAME_WIN]: "/sound/battle/postgame-win.ogg",

  [SOUND_KEYS.WIN_HORN]: "/sound/battle/win-horn.ogg",

  [SOUND_KEYS.SMALL_BASS_BOOM]: "/sound/battle/small-bass-boom.ogg",

  [SOUND_KEYS.SPIN_SUBTLE]: "/sound/battle/spin-subtle.ogg",

  [SOUND_KEYS.BATTLE_BAG_DROP]: "/sound/battle/bag-drop.ogg",

  [SOUND_KEYS.MINES_TILE_HOVER]: "/sound/mines/mines-tile-hover.ogg",

  [SOUND_KEYS.MINES_TILE_CLICK]: "/sound/mines/mines-tile-click.ogg",
  [SOUND_KEYS.MINES_POSTGAME_WIN]: "/sound/mines/stake-win.mp3",

  [SOUND_KEYS.MINES_TILE_REVEAL]: "/sound/mines/stake-gem0.mp3",

  [SOUND_KEYS.MINES_POSTGAME_BUST]: "/sound/mines/stake-mine.mp3",
  [SOUND_KEYS.UPGRADER_SPIN]: "/sound/upgrader-spin.mp3",
  [SOUND_KEYS.UPGRADER_SPARKLE]: "/sound/upgrader-sparkle.mp3",
  [SOUND_KEYS.DICE_PLACE_BET]: "/sound/dice/place-bet.ogg",
  [SOUND_KEYS.DICE_ROLL_TICK]: "/sound/dice/roll-tick.ogg",
  [SOUND_KEYS.DICE_ROLL_TICK_SINGLE]: "/sound/dice/roll-tick-single.ogg",
  [SOUND_KEYS.DICE_SLIDER_TICK]: "/sound/dice/slider-tick.ogg",
  [SOUND_KEYS.DICE_WIN]: "/sound/dice/win.ogg",
} as const;

export type SoundKey = keyof typeof SOUND_KEYS;

export { SOUND_KEYS, SOUND_PATHS };

