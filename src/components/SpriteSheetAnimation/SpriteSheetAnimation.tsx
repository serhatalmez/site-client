import { useEffect, useRef } from "react";

const SpriteSheetAnimationAnimation = ({
  width,
  height,
  frameDuration,
  totalFrames,
  startFrame,
  location,
}: {
  width: number;
  height: number;
  frameDuration: number;
  totalFrames: number;
  startFrame: number;
  location: string;
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const image = new Image();
    image.src = location;
    imageRef.current = image;

    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const frameWidth = image.width;
    const frameHeight = image.height / totalFrames;

    let currentFrame = startFrame;

    const drawFrame = () => {
      ctx.clearRect(0, 0, frameWidth, frameHeight);
      ctx.drawImage(
        image,
        0,
        frameHeight * currentFrame,
        frameWidth,
        frameHeight,
        0,
        0,
        frameWidth,
        frameHeight,
      );

      currentFrame = (currentFrame + 1) % totalFrames;
    };

    const interval = setInterval(drawFrame, frameDuration);

    return () => clearInterval(interval);
  }, [frameDuration, totalFrames, startFrame, location]);

  return <canvas ref={canvasRef} width={width} height={height} />;
};

export { SpriteSheetAnimationAnimation };
