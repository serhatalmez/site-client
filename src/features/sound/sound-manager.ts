"use client";
import type { SoundKey } from "@/features/app/constants/sounds";
import { SOUND_PATHS } from "@/features/app/constants/sounds";
import { isBrowser } from "@/utils/is-browser";
class SoundManager {
  private audioContext: AudioContext | null = null;
  private soundBuffers: Map<string, AudioBuffer> = new Map();
  private globalVolume: number = 0.25;
  private gainNode!: GainNode;
  private readonly volumeKey = "globalVolume";
  private activeSounds: Set<AudioBufferSourceNode> = new Set();
  private readonly maxConcurrentSounds = 2;

  constructor() {
    if (isBrowser() && window.AudioContext) {
      this.audioContext = new (
        window.AudioContext || window.webkitAudioContext
      )();
      this.gainNode = this.audioContext.createGain();
      this.gainNode.connect(this.audioContext.destination);

      this.initializeSounds();

      // Add listener to resume AudioContext on first user interaction
      const resumeAudioContext = () => {
        if (this.audioContext && this.audioContext.state === "suspended") {
          this.audioContext.resume();
        }
        window.removeEventListener("click", resumeAudioContext);
        window.removeEventListener("keydown", resumeAudioContext);
      };

      window.addEventListener("click", resumeAudioContext);
      window.addEventListener("keydown", resumeAudioContext);
    }

    this.loadStoredVolume();
  }

  private async initializeSounds(): Promise<void> {
    if (!this.audioContext) return;

    for (const key in SOUND_PATHS) {
      await this.loadSoundBuffer(
        key as SoundKey,
        SOUND_PATHS[key as keyof typeof SOUND_PATHS],
      );
    }
  }

  private async loadSoundBuffer(key: SoundKey, path: string): Promise<void> {
    if (!this.audioContext) return;

    try {
      const response = await fetch(path);
      const arrayBuffer = await response.arrayBuffer();
      const buffer = await this.audioContext.decodeAudioData(arrayBuffer);
      // console.log(`Sound buffer for "${key}" loaded successfully.`);

      this.soundBuffers.set(key, buffer);
    } catch (error) {
      // console.error(`Failed to load sound buffer for "${key}":`, error);
    }
  }

  private createNewAudioSource(key: SoundKey): AudioBufferSourceNode {
    const source = this.audioContext!.createBufferSource();
    const buffer = this.soundBuffers.get(key);
    if (buffer) {
      source.buffer = buffer;
    }
    source.connect(this.gainNode);
    return source;
  }

  play(key: SoundKey): void {
    if (!this.audioContext) return;

    if (this.audioContext.state === "suspended") {
      // console.warn("AudioContext is suspended. Waiting for resume.");
    } else {
      this._playSound(key);
    }
  }

  private _playSound(key: SoundKey): void {
    // Stop the oldest sound if we've reached the max concurrent limit
    if (this.activeSounds.size >= this.maxConcurrentSounds) {
      const oldestSound = this.activeSounds.values().next().value;
      if (oldestSound) {
        try {
          oldestSound.stop();
        } catch (e) {
          // Sound may already be stopped
        }
        this.activeSounds.delete(oldestSound);
      }
    }

    const buffer = this.soundBuffers.get(key);
    if (buffer) {
      const source = this.createNewAudioSource(key);
      source.start();
      this.activeSounds.add(source);

      source.onended = () => {
        this.activeSounds.delete(source);
        source.disconnect();
      };
    }
  }

  stop(key: SoundKey): void {
    // console.warn("Stop operation is redundant with current sound management.");
  }

  private loadStoredVolume() {
    if (isBrowser()) {
      const storedVolume = localStorage.getItem(this.volumeKey);
      if (storedVolume !== null) {
        this.globalVolume = parseFloat(storedVolume);
      }
      this.applyVolume();
    }
  }
  private applyVolume() {
    if (this.gainNode) {
      this.gainNode.gain.value = this.globalVolume;
    }
  }

  setGlobalVolume(volume: number): void {
    this.globalVolume = volume;
    if (isBrowser()) {
      localStorage.setItem(this.volumeKey, String(volume));
    }
    this.applyVolume();
  }

  toggleMuteOn(): void {
    this.globalVolume = 0;
    this.applyVolume();
  }

  toggleMuteOff(): void {
    this.loadStoredVolume();
  }

  getGlobalVolume(): number {
    return this.globalVolume;
  }
}

export const soundManager = new SoundManager();
