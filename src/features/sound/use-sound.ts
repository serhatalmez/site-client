import { useCallback } from "react";

import { soundManager } from "./sound-manager";
import type { SoundKey } from "./type";

export const useSound = () => {
  const play = useCallback((key: SoundKey) => {
    soundManager.play(key);
  }, []);

  return {
    play,
  };
};
