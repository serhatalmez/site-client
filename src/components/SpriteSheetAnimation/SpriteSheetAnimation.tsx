import { useEffect, useRef } from "react";

interface SpriteSheetAnimationProps {
  width: number;
  height: number;
  frameDuration: number;
  totalFrames: number;
  startFrame: number;
  location: string;
  isLooping: boolean;
  rows: number;
  columns: number;
}

const SpriteSheetAnimation = ({
  width,
  height,
  frameDuration,
  totalFrames,
  startFrame,
  location,
  isLooping = true,
  rows,
  columns,
}: SpriteSheetAnimationProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    const image = new Image();
    image.src = location;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let currentFrame = startFrame;
    let isImageLoaded = false;

    const handleImageLoad = () => {
      isImageLoaded = true;

      const frameWidth = image.width / columns;
      const frameHeight = image.height / rows;

      const drawFrame = () => {
        if (!isImageLoaded || !ctx) return;

        const row = Math.floor((currentFrame - 1) / columns);
        const col = (currentFrame - 1) % columns;

        ctx.clearRect(0, 0, width, height);

        ctx.drawImage(
          image,
          col * frameWidth,
          row * frameHeight,
          frameWidth,
          frameHeight,
          (canvas.width - width) / 2,
          (canvas.height - height) / 2,
          width,
          height,
        );

        if (currentFrame < totalFrames - 1) {
          currentFrame++;
        } else if (isLooping) {
          currentFrame = 0;
        } else {
          cancelAnimationFrame(animationFrameId.current!);
          return;
        }

        animationFrameId.current = requestAnimationFrame(() =>
          setTimeout(drawFrame, frameDuration),
        );
      };

      drawFrame();
    };

    image.onload = handleImageLoad;

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [
    frameDuration,
    totalFrames,
    startFrame,
    location,
    width,
    height,
    isLooping,
    rows,
    columns,
  ]);

  return <canvas ref={canvasRef} width={width} height={height} />;
};

export { SpriteSheetAnimation };
