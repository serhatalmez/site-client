const SOUND_KEYS = {
  WIN: "win",
  ROULETTE_TICK: "roulette_tick",
  UPGRADER_WIN: "upgrader_win",
  BATTLES_CLICK: "BATTLES_CLICK",
  COINFLIP: "coinflip",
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

export type SoundKey = keyof typeof SOUND_KEYS;

export { SOUND_KEYS };
export type { SoundConfig };
