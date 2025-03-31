'use client';

const SOUND_KEYS = {
  WIN: "WIN",
  ROULETTE_TICK: "ROULETTE_TICK",
  BATTLES_CLICK: "BATTLES_CLICK",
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
  [SOUND_KEYS.WIN]: "/sound/win.ogg",
  [SOUND_KEYS.ROULETTE_TICK]: "/sound/tick.ogg",
  [SOUND_KEYS.PLINKO_PAYOUT]: "/sound/payout.ogg",
  [SOUND_KEYS.BATTLES_CLICK]: "/sound/battles-click-sound.ogg",
  [SOUND_KEYS.GOLD_BAG]: "/sound/gold-bag.ogg",
  [SOUND_KEYS.GOLD_SPIN]: "/sound/gold-spin-new.ogg",
} as const;

export type SoundKey = keyof typeof SOUND_KEYS;

export { SOUND_KEYS, SOUND_PATHS };
export type { SoundConfig };