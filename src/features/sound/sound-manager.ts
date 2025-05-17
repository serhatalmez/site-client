"use client";
import type { SoundKey } from "@/constants/sounds";
import { SOUND_PATHS } from "@/constants/sounds";
class SoundManager {
  private audioContext: AudioContext | null = null;
  private soundBuffers: Map<string, AudioBuffer> = new Map();
  private globalVolume: number = 0.25;
  private gainNode!: GainNode;
  private readonly volumeKey = "globalVolume";

  constructor() {
    if (typeof window !== "undefined" && window.AudioContext) {
      this.audioContext = new (window.AudioContext ||
        window.webkitAudioContext)();
      this.gainNode = this.audioContext.createGain();
      this.gainNode.connect(this.audioContext.destination);
      this.initializeSounds();
    }

    this.loadStoredVolume();
  }

  private async initializeSounds(): Promise<void> {
    if (!this.audioContext) return;

    // console.log("Initializing sounds...");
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
    if (!this.audioContext) {
      // console.error("AudioContext is not initialized.");
      return;
    }

    const buffer = this.soundBuffers.get(key);
    if (buffer) {
      const source = this.createNewAudioSource(key);
      source.start();

      source.onended = () => {
        source.disconnect();
        source.stop();
      };
    } else {
      // console.warn(`Sound buffer for "${key}" not found.`);
    }
  }

  stop(key: SoundKey): void {
    // console.warn("Stop operation is redundant with current sound management.");
  }

  private loadStoredVolume() {
    if (typeof window !== "undefined") {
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
    if (typeof window !== "undefined") {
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
