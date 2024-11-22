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
  onBlurChange?: (blurIntensity: number) => void;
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
  onBlurChange,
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

    const audio = new Audio(
      "https://cdn.discordapp.com/attachments/1309586741857882124/1309586770169565314/alternate_cf.mp3?ex=67421f38&is=6740cdb8&hm=ededdd3839bd4bdf2794da1a605a3caf2cce7653fd652941b1a922120b190508",
    );

    audio.play().catch((error) => {
      console.error("Error playing audio:", error);
    });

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

        if (onBlurChange) {
          const progress = currentFrame / totalFrames;

          const easedProgress = Math.sin(Math.PI * progress);
          const intensityFactor =
            progress < 0.5
              ? Math.pow(easedProgress, 1)
              : Math.pow(easedProgress, 10);

          const blurIntensity = intensityFactor * 10;

          onBlurChange(blurIntensity);
        }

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
    onBlurChange,
  ]);

  return <canvas ref={canvasRef} width={width} height={height} />;
};

export { SpriteSheetAnimation };
