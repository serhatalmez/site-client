import { SOUND_KEYS } from "@/features/sound/type";

const SOUND_PATHS = {
  [SOUND_KEYS.WIN]: "general/win.mp3",
  [SOUND_KEYS.ROULETTE_TICK]: "roulette/tick.mp3",
  [SOUND_KEYS.UPGRADER_WIN]: "upgrader/win.mp3",
  [SOUND_KEYS.PLINKO_PAYOUT]: "plinko/payout.mp3",
  [SOUND_KEYS.BATTLES_CLICK]: "battles/battles-click-sound.wav",
  [SOUND_KEYS.GOLD_BAG]: "battles/gold-bag.wav",
  [SOUND_KEYS.COINFLIP]: "coinflip/coinflip.mp3",
  [SOUND_KEYS.GOLD_SPIN]: "battles/gold-spin.mp3",
} as const;

export { SOUND_PATHS };
