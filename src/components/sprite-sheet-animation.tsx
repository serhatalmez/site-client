import { useEffect, useMemo, useRef } from "react";

interface SpriteSheetAnimationProps {
  width: number;
  height: number;
  frameDuration: number;
  totalFrames: number;
  src: string;
  loop: boolean;
  columns: number;
  className?: string;
  pause?: boolean;
  onBlurChange?: (blurIntensity: number) => void;
}

const SpriteSheetAnimation = ({
  width,
  height,
  frameDuration,
  totalFrames,
  src,
  loop = true,
  columns,
  pause = false,
  className,
  onBlurChange,
}: SpriteSheetAnimationProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameId = useRef<number | null>(null);

  const rows = useMemo(() => {
    return Math.ceil(totalFrames / columns);
  }, [totalFrames, columns]);

  useEffect(() => {
    const image = new Image();
    image.src = src;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", {
      // Enable image smoothing options
      alpha: true,
      antialias: true,
    }) as CanvasRenderingContext2D;
    if (!ctx) return;

    // Set image smoothing properties
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    let currentFrame = 1;
    let isImageLoaded = false;

    const handleImageLoad = () => {
      isImageLoaded = true;

      // Calculate frame dimensions
      const frameWidth = image.width / columns;
      const frameHeight = image.height / rows;

      // Set canvas dimensions to device pixel ratio for sharper rendering
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;

      // Scale canvas CSS dimensions
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Scale context according to device pixel ratio
      ctx.scale(dpr, dpr);

      const drawFrame = () => {
        if (!isImageLoaded || !ctx) return;

        const row = Math.floor((currentFrame - 1) / columns);
        const col = (currentFrame - 1) % columns;

        ctx.clearRect(0, 0, width, height);

        // Use crisp edges for pixel art, or remove for smooth scaling
        ctx.imageSmoothingEnabled = true; // Comment this line for smooth scaling

        ctx.drawImage(
          image,
          col * frameWidth,
          row * frameHeight,
          frameWidth,
          frameHeight,
          (canvas.width / dpr - width) / 2,
          (canvas.height / dpr - height) / 2,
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
          const blurIntensity = intensityFactor * 0;
          onBlurChange(blurIntensity);
        }

        if (currentFrame < totalFrames - 1) {
          currentFrame++;
        } else if (loop) {
          currentFrame = 1;
        } else {
          cancelAnimationFrame(animationFrameId.current!);
          return;
        }

        if (pause) {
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
    location,
    width,
    height,
    loop,
    columns,
    onBlurChange,
    pause,
  ]);

  return <canvas ref={canvasRef} className={className} />;
};

export { SpriteSheetAnimation };
