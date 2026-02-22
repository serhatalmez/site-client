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
  pause?: boolean;
  width?: number;
  height?: number;
  className?: string;
};

export default function SpritePlayer({
  src,
  frameWidth,
  frameHeight,
  frameCount,
  cols,
  fps = 12,
  loop = true,
  pause = false,
  width,
  height,
  className,
}: SpritePlayerProps) {
  const [frame, setFrame] = useState(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef(0);
  const stoppedRef = useRef(false);

  const col = frame % cols;
  const row = Math.floor(frame / cols);

  // Use provided width/height or fall back to frame dimensions
  const displayWidth = width ?? frameWidth;
  const displayHeight = height ?? frameHeight;

  // Calculate scale ratios
  const scaleX = displayWidth / frameWidth;
  const scaleY = displayHeight / frameHeight;

  // Calculate the total sprite sheet dimensions scaled
  const totalCols = cols;
  const totalRows = Math.ceil(frameCount / cols);
  const spriteSheetWidth = totalCols * frameWidth * scaleX;
  const spriteSheetHeight = totalRows * frameHeight * scaleY;

  useEffect(() => {
    const frameDuration = 1000 / fps;

    const tick = (time: number) => {
      if (stoppedRef.current || pause) return;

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
  }, [fps, frameCount, loop, pause]);

  // console.log(`-${col * frameWidth}px -${row * frameHeight}px`);

  return (
    <div
      className={className}
      style={{
        width: displayWidth,
        height: displayHeight,
        overflow: "hidden",
        backgroundImage: `url(${src})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: `-${col * frameWidth * scaleX}px -${row * frameHeight * scaleY}px`,
        backgroundSize: `${spriteSheetWidth}px ${spriteSheetHeight}px`,
      }}
    />
  );
}
