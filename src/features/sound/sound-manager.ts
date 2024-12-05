import { Howl } from "howler";

import { SOUND_PATHS } from "@/contexts/AppContext/constants";

import type { SoundConfig } from "./type";
import { SOUND_KEYS } from "./type";

const Path = (path: string) => `/assets/sound/${path}`;

class SoundManager {
  private sounds: Map<string, Howl> = new Map();
  private globalVolume: number = 0.5;

  constructor(initialVolume: number = 0.5) {
    this.globalVolume = initialVolume;
    this.initializeSounds();
  }

  private initializeSounds(): void {
    this.registerSound(SOUND_KEYS.WIN, {
      src: [Path(SOUND_PATHS[SOUND_KEYS.WIN])],
      volume: 0.7,
    });

    this.registerSound(SOUND_KEYS.ROULETTE_TICK, {
      src: [Path(SOUND_PATHS[SOUND_KEYS.ROULETTE_TICK])],
      volume: 0.5,
    });

    this.registerSound(SOUND_KEYS.UPGRADER_WIN, {
      src: [Path(SOUND_PATHS[SOUND_KEYS.UPGRADER_WIN])],
      volume: 0.7,
    });

    this.registerSound(SOUND_KEYS.PLINKO_PAYOUT, {
      src: [Path(SOUND_PATHS[SOUND_KEYS.PLINKO_PAYOUT])],
      volume: 0.6,
    });

    this.registerSound(SOUND_KEYS.BATTLES_CLICK, {
      src: [Path(SOUND_PATHS[SOUND_KEYS.BATTLES_CLICK])],
      volume: 0.5,
    });

    this.registerSound(SOUND_KEYS.GOLD_BAG, {
      src: [Path(SOUND_PATHS[SOUND_KEYS.GOLD_BAG])],
      volume: 0.6,
    });

    this.registerSound(SOUND_KEYS.COINFLIP, {
      src: [Path(SOUND_PATHS[SOUND_KEYS.COINFLIP])],
      volume: 0.7,
    });

    this.registerSound(SOUND_KEYS.GOLD_BAG, {
      src: [Path(SOUND_PATHS[SOUND_KEYS.GOLD_BAG])],
      volume: 0.6,
    });

    this.registerSound(SOUND_KEYS.GOLD_SPIN, {
      src: [Path(SOUND_PATHS[SOUND_KEYS.GOLD_SPIN])],
      volume: 0.6,
    });
  }

  registerSound(key: string, config: SoundConfig): void {
    const sound = new Howl({
      src: config.src,
      volume:
        config.volume !== undefined
          ? config.volume * this.globalVolume
          : this.globalVolume,
      loop: config.loop || false,
      autoplay: config.autoplay || false,
    });

    this.sounds.set(key, sound);
  }

  play(key: string): void {
    const sound = this.sounds.get(key);
    if (sound) {
      sound.play();
    }
  }

  stop(key: string): void {
    const sound = this.sounds.get(key);
    if (sound) {
      sound.stop();
    }
  }

  setGlobalVolume(volume: number): void {
    this.globalVolume = volume;
    this.sounds.forEach((sound) => {
      sound.volume(volume);
    });
  }
}

export const soundManager = new SoundManager();
