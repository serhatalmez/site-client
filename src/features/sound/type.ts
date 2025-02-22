const SOUND_KEYS = {
  WIN: "win",
  ROULETTE_TICK: "roulette_tick",
  UPGRADER_WIN: "upgrader_win",
  BATTLES_CLICK: "BATTLES_CLICK",
  COINFLIP: "COINFLIP",
  PLINKO_PAYOUT: "PLINKO_PAYOUT",
  GOLD_BAG: "GOLD_BAG",
  GOLD_SPIN: "GOLD_SPIN",
} as const;

interface SoundConfig {
  src: string[];
  volume?: number;
  loop?: boolean;
  autoplay?: boolean;
}

const SOUND_PATHS = {
  [SOUND_KEYS.WIN]: "general/win.mp3",
  [SOUND_KEYS.ROULETTE_TICK]: "roulette/tick.mp3",
  [SOUND_KEYS.UPGRADER_WIN]: "upgrader/win.mp3",
  [SOUND_KEYS.PLINKO_PAYOUT]: "plinko/payout.mp3",
  [SOUND_KEYS.BATTLES_CLICK]: "battles/battles-click-sound.wav",
  [SOUND_KEYS.GOLD_BAG]: "battles/gold-bag.wav",
  [SOUND_KEYS.COINFLIP]: "coinflip/coinflip.mp3",
  [SOUND_KEYS.GOLD_SPIN]: "battles/gold-spin-new.mp3",
} as const;

export type SoundKey = keyof typeof SOUND_KEYS;

export { SOUND_KEYS, SOUND_PATHS };
export type { SoundConfig };
