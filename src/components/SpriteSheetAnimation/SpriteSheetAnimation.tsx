import { useEffect, useRef } from "react";

interface SpriteSheetAnimationProps {
  width: number;
  height: number;
  frameDuration: number;
  totalFrames: number;
  startFrame: number;
  location: string;
  isLooping: boolean;
}

const SpriteSheetAnimation = ({
  width,
  height,
  frameDuration,
  totalFrames,
  startFrame,
  location,
  isLooping = true,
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
      const frameWidth = image.width;
      const frameHeight = image.height / totalFrames;

      const drawFrame = () => {
        if (!isImageLoaded || !ctx) return;

        ctx.clearRect(0, 0, frameWidth, frameHeight);
        ctx.drawImage(
          image,
          0,
          frameHeight * currentFrame,
          frameWidth,
          frameHeight,
          0,
          0,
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
  ]);

  return <canvas ref={canvasRef} width={width} height={height} />;
};

export { SpriteSheetAnimation };
