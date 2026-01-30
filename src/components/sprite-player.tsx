"use client";

import { useEffect, useRef, useState } from "react";

type SpritePlayerProps = {
  src: string;
  frameWidth: number;
  frameHeight: number;
  frameCount: number;
  cols: number;
  fps?: number;
  loop?: boolean;
};

export default function SpritePlayer({
  src,
  frameWidth,
  frameHeight,
  frameCount,
  cols,
  fps = 12,
  loop = true,
}: SpritePlayerProps) {
  const [frame, setFrame] = useState(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef(0);
  const stoppedRef = useRef(false);

  const col = frame % cols;
  const row = Math.floor(frame / cols);

  useEffect(() => {
    const frameDuration = 1000 / fps;

    const tick = (time: number) => {
      if (stoppedRef.current) return;

      if (time - lastTimeRef.current >= frameDuration) {
        setFrame((prev) => {
          const next = prev + 1;

          if (next >= frameCount) {
            if (loop) {
              return 0;
            } else {
              stoppedRef.current = true;
              return prev;
            }
          }

          return next;
        });

        lastTimeRef.current = time;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      stoppedRef.current = false;
    };
  }, [fps, frameCount, loop]);

  console.log(`-${col * frameWidth}px -${row * frameHeight}px`);

  return (
    <div
      style={{
        width: frameWidth,
        height: frameHeight,
        overflow: "hidden",
        backgroundImage: `url(${src})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: `-${col * frameWidth}px -${row * frameHeight}px`,
      }}
    />
  );
}
