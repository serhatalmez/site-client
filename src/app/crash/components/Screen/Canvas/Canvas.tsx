"use client";
import React, {
  useRef,
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";
import SpriteSheet from "@/libraries/SpriteSheet";

import { commafy } from "@/utils/commafy";
import { useCrashContext } from "@/contexts/CrashContext/CrashContext";
import * as NextImage from "next/image";

import "@/app/crash/components/Screen/Canvas/Canvas.scss";
import { ECrashStates } from "@/features/crash/types";
import { isBrowser } from "@/utils/isBrowser";

interface CrashCanvasProps {
  width: number;
  height: number;
}

const CrashCanvas = forwardRef(function CrashCanvas(
  { width, height }: CrashCanvasProps,
  _ref: any
) {
  const { round, startingAt } = useCrashContext();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [visibleImages, setVisibleImages] = useState<boolean[]>([]);

  const defs = useRef<any>({
    gap: 60,
    origin: { x: 0, y: 0 },
    borders: { x: 0, y: 0 },
    axisXMaxValue: 1000,
    axisYMultiplier: 6,
    axisPlotValue: { x: 0, y: 0 },
    plotSize: { width: 0, height: 0 },
    increment: { width: 0, height: 0 },
    currentX: 0,
    extraY: 65,
    crashedAt: 0,
  }).current;

  const [lastPoint, setLastPoint] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [lastAngle, setLastAngle] = useState(0);
  const [yOffset, setYOffset] = useState(0);

  useEffect(() => {
    if (round.state === ECrashStates.CRASHED) {
      setVisibleImages(Array(3).fill(false));

      // Loop to set timeouts for each image
      visibleImages.forEach((_, index) => {
        setTimeout(() => {
          setVisibleImages((prev) => {
            const newVisibleImages = [...prev];
            newVisibleImages[index] = true;
            return newVisibleImages;
          });
        }, index * 400);
      });
    }

    if (round.state === ECrashStates.PREPARATION) {
      setVisibleImages(Array(3).fill(false));
    }
  }, [round.state]);

  const getTimeElapsed = (startingAt: number) => {
    let timeElapsed = Date.now() - startingAt;
    if (defs.crashedAt && timeElapsed > defs.crashedAt) {
      timeElapsed = defs.crashedAt;
    }
    return timeElapsed;
  };
  useImperativeHandle(_ref, () => ({
    renderCanvas,
  }));

  const smoothedTime = useRef(0);

  useEffect(() => {
    renderCanvas();
    if (round.state === "PREPARATION") {
      defs.crashedAt = 0;
      smoothedTime.current = 0;
    }

    // Cleanup on unmount or when dependencies change
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [round.currentMultiplier, round.state, width, height]);

  const calculateDefs = () => {
    defs.origin = { x: defs.gap, y: height - defs.gap };
    defs.borders = {
      x: width - defs.gap,
      y: width - defs.gap,
    };

    const currentTime = getTimeElapsed(startingAt);
    const currentMultiplier = growthFunc(currentTime);

    defs.axisPlotValue.x = Math.max(defs.axisXMaxValue, currentTime) / 1000; // Now in seconds
    defs.axisPlotValue.y = Math.max(defs.axisYMultiplier, currentMultiplier);

    defs.plotSize.width = width - 2 * defs.gap;
    defs.plotSize.height = height - 2 * defs.gap;

    defs.increment.width = defs.plotSize.width / defs.axisPlotValue.x;
    defs.increment.height = defs.plotSize.height / (defs.axisPlotValue.y - 1);

    defs.currentX = (currentTime * defs.increment.width) / 1000; // Now correct for seconds
  };

  const drawYAxes = () => {
    const ctx = (canvasRef.current as HTMLCanvasElement)?.getContext("2d");

    if (!ctx) return;

    ctx.lineWidth = 1;
    ctx.font = "12px Montserrat-600";
    ctx.fillStyle = "#F6C358";
    ctx.textAlign = "right";

    const currentMultiplier = round.currentMultiplier;
    const maxY = Math.max(currentMultiplier, 3); // Ensure we always show at least up to 5x

    // Use stepValues to determine the interval
    const step = stepValues(maxY - 1);

    // Create gradient for horizontal lines
    const lineGradient = ctx.createLinearGradient(
      defs.origin.x,
      0,
      defs.borders.x,
      0
    );
    lineGradient.addColorStop(0, "rgba(246, 195, 88, 0.1)"); // 20% opacity
    lineGradient.addColorStop(1, "rgba(246, 195, 88, 0.1)"); // 20% opacity

    // Draw labels and horizontal lines
    for (let value = 1; value <= maxY; value += step) {
      const y =
        defs.origin.y -
        ((value - 1) / (defs.axisPlotValue.y - 1)) * defs.plotSize.height;

      // Draw label on the right side
      ctx.fillText("x" + value.toFixed(2), defs.borders.x + 35, y - 15);

      // Draw horizontal dotted line with gradient color and low opacity
      ctx.beginPath();
      ctx.strokeStyle = lineGradient;
      ctx.setLineDash([5, 5]); // Set line to dotted
      ctx.moveTo(defs.origin.x, y - 15);
      ctx.lineTo(defs.borders.x, y - 15);
      ctx.stroke();
      ctx.setLineDash([]); // Reset line dash
    }
  };

  const drawXAxes = () => {
    const ctx = (canvasRef.current as HTMLCanvasElement)?.getContext("2d");
    if (!ctx) return;

    if (round.currentMultiplier < 1.03) return;

    const totalTimeInSeconds = Math.ceil(defs.axisPlotValue.x);
    const secondInterval = Math.max(
      1,
      Math.floor(stepValues(totalTimeInSeconds))
    );

    ctx.lineWidth = 1;
    ctx.strokeStyle = "White";
    ctx.font = "12px Montserrat-500";
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";

    // Show only integer values
    for (let sec = 0; sec <= totalTimeInSeconds; sec += secondInterval) {
      const x =
        (sec / defs.axisPlotValue.x) * defs.plotSize.width + defs.origin.x;
      const y = defs.origin.y + defs.gap / 2;

      // Draw label
      ctx.fillText(sec + "s", x, y);

      // Draw triangle marker
      const triangleSize = 10;
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.moveTo(x - triangleSize / 2, y - 15);
      ctx.lineTo(x + triangleSize / 2, y - 15);
      ctx.lineTo(x, y - 15 - triangleSize);
      ctx.fill();

      // Draw tick mark
      ctx.beginPath();
      ctx.moveTo(x, defs.origin.y);
      ctx.lineTo(x, defs.origin.y - 5);
      ctx.stroke();
    }
  };

  const getSmoothedTimeElapsed = (startingAt: number) => {
    const rawTimeElapsed = Date.now() - startingAt;
    const targetTime = defs.crashedAt
      ? Math.min(rawTimeElapsed, defs.crashedAt)
      : rawTimeElapsed;

    // Adjust the smoothing factor as needed
    const smoothingFactor = 0.9;
    smoothedTime.current +=
      (targetTime - smoothedTime.current) * smoothingFactor;
    return smoothedTime.current;
  };

  const drawGraph = () => {
    const ctx = (canvasRef.current as HTMLCanvasElement)?.getContext("2d");

    if (!ctx) return;

    const currentTime = getSmoothedTimeElapsed(startingAt) / 1000; // Convert to seconds

    // Initialize the starting point
    ctx.beginPath();
    ctx.moveTo(defs.origin.x, defs.origin.y);

    let lastX = defs.origin.x;
    let lastY = defs.origin.y;

    const currentT = currentTime;
    const multiplier = growthFunc(currentT * 1000); // Convert to ms
    const y =
      defs.origin.y -
      ((multiplier - 1) / (defs.axisPlotValue.y - 1)) * defs.plotSize.height;

    // Calculate X position
    const x = currentT * defs.increment.width + defs.origin.x;

    setLastAngle(90 * -(1 - growthFunc(currentT * 105)));
    setYOffset(45 + (100 - 45) * Math.exp(-0.0252 * currentT));

    // // Stop updating increment if X exceeds maxXValue
    // if (x >= maxXValue) {
    //   // Adjust x to not exceed maxXValue
    //   tIncrement = 0; // Stop incrementing time
    //   const excessX = x - maxXValue;
    //   lastX = maxXValue;
    //   lastY = y;
    //   break;
    // } else {
    //   lastX = x;
    //   lastY = y;
    // }

    if (isFinite(x) && isFinite(y)) {
      ctx.lineTo(x, y);

      lastX = x;
      lastY = y;
    }

    // Draw the gradient if the conditions are met
    if (
      round.currentMultiplier >= 1.02 &&
      isFinite(defs.origin.x) &&
      isFinite(defs.origin.y) &&
      isFinite(lastX) &&
      isFinite(lastY)
    ) {
      setLastPoint({ x: lastX, y: lastY });

      const lineGradient = ctx.createLinearGradient(
        defs.origin.x,
        defs.origin.y,
        lastX,
        lastY
      );
      lineGradient.addColorStop(0, "rgba(246, 195, 88, 0)");
      lineGradient.addColorStop(1, "#F6C358");
      ctx.strokeStyle = lineGradient;
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.lineTo(lastX, defs.origin.y);
      ctx.lineTo(defs.origin.x, defs.origin.y);
      ctx.save();
      ctx.clip();

      const areaGradient = ctx.createLinearGradient(0, 0, 0, defs.origin.y);
      areaGradient.addColorStop(0, "rgba(246, 195, 88, 0.4)");
      areaGradient.addColorStop(1, "rgba(246, 195, 88, 0.00)");
      ctx.fillStyle = areaGradient;
      ctx.fillRect(0, 0, defs.borders.x, defs.origin.y);
      ctx.restore();
    }
  };

  const drawPlayersCashedOut = () => {
    const ctx = (canvasRef.current as HTMLCanvasElement)?.getContext("2d");

    if (!ctx || round.state === "PREPARATION") return;

    for (const userId in round.bets) {
      const bet = round.bets[userId];
      if (bet.cashedOutAt !== undefined && bet.cashedOutAt !== null) {
        const imageSize = 32;

        // Calculate Y position based on the cashout multiplier
        const drawY =
          defs.origin.y -
          ((bet.cashedOutAt - 1) / (defs.axisPlotValue.y - 1)) *
            defs.plotSize.height -
          imageSize / 2;

        // Calculate X position using smoothed time
        const cashoutTime = (bet.cashedOutAt - 1) / 0.00006; // Inverse of growthFunc
        const drawX =
          (cashoutTime / 1000 / defs.axisPlotValue.x) * defs.plotSize.width +
          defs.origin.x -
          imageSize / 2;

        const middleX = drawX + imageSize / 2;
        const middleY = drawY + imageSize / 2;

        // Don't draw if outside the plot area
        if (
          middleX < defs.origin.x ||
          middleX > defs.borders.x ||
          middleY < defs.gap ||
          middleY > defs.origin.y
        ) {
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(middleX, middleY, imageSize / 2, 0, 2 * Math.PI);
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#D1A751";
        ctx.stroke();
        ctx.clip();

        // Draw avatar
        if (bet.avatar) {
          if (!isBrowser) return null;

          const avatar = new Image();

          avatar.src = bet.avatar;

          ctx.drawImage(avatar, drawX, drawY, imageSize, imageSize);
          ctx.restore();

          // Draw labels and chip sprite
          ctx.textAlign = "center";

          // Draw multiplier text
          ctx.font = "600 15px Montserrat";
          ctx.fillStyle = "#fff";
          const multiplierDrawX = middleX;
          const multiplierDrawY = middleY - imageSize / 2 - 25;
          ctx.fillText(
            `x${bet.cashedOutAt!.toFixed(2)}`,
            multiplierDrawX,
            multiplierDrawY
          );

          // Draw cashed out amount text with chip sprite
          ctx.font = "600 14px Montserrat";
          const winnings = commafy(Math.floor(bet.amount * bet.cashedOutAt!));
          const winningsDrawX = middleX;
          const winningsDrawY = middleY - imageSize / 2 - 5;
          ctx.fillStyle = "#3CF3B1";

          // Draw chip sprite
          const chipSize = 16;
          const chipX =
            winningsDrawX -
            ctx.measureText("+" + winnings).width / 2 -
            chipSize -
            5;
          const chipY = winningsDrawY - chipSize / 2;

          if (!isBrowser) return null;

          const chipImage = new Image();
          chipImage.src = "/assets/img/app/chips.svg";

          ctx.drawImage(chipImage, chipX, chipY, chipSize, chipSize);

          // Draw winnings text with "+" prefix
          ctx.fillText("+" + winnings, winningsDrawX, winningsDrawY);
        } else {
          ctx.restore();
        }
      }
    }
  };

  const drawAxes = () => {
    if (round.state === "PREPARATION") return;
    drawYAxes();
    drawXAxes();
  };

  const clear = () => {
    const ctx = (canvasRef.current as HTMLCanvasElement)?.getContext("2d");

    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
  };

  const growthFunc = (tMs: number) => {
    return Math.pow(Math.E, 0.00006 * tMs);
  };

  const stepValues = (x: number) => {
    let c = 0.4;
    let r = 0.1;
    while (true) {
      if (x < c) return r;
      c *= 5;
      r *= 2;
      if (x < c) return r;
      c *= 2;
      r *= 5;
    }
  };

  let animationFrameId: number;
  const renderCanvas = () => {
    clear();
    calculateDefs();
    drawAxes();
    drawGraph();
    drawPlayersCashedOut();

    animationFrameId = requestAnimationFrame(renderCanvas);
  };

  // useEffect(() => {
  //   if (round.state === "PREPARATION") {
  //     // Reset animations
  //     spriteSheets.rocketExplosion.reset();
  //     spriteSheets.rocket.reset();
  //     defs.crashedAt = 0;
  //     smoothedTime.current = 0;
  //   }
  //
  //   if (round.state === "CRASHED" && !defs.crashedAt) {
  //     defs.crashedAt = getTimeElapsed(startingAt);
  //   }
  //
  //   const animationId = requestAnimationFrame(renderCanvas);
  //
  //   // Cleanup on unmount or when dependencies change
  //   return () => {
  //     cancelAnimationFrame(animationId);
  //   };
  // }, [round.currentMultiplier, round.state, width, height]);

  const imageStyles = [
    {
      left: `${lastPoint.x - 105}px`,
      top: `${lastPoint.y - yOffset}px`,
      transform: `rotate(78deg)`,
      zIndex: 98,
    },
    {
      left: `${lastPoint.x - 189}px`,
      top: `${lastPoint.y - yOffset + 68}px`,
      transform: `rotate(209deg)`,
      zIndex: 99,
    },
    {
      left: `${lastPoint.x - 328}px`,
      top: `${lastPoint.y - yOffset - 74}px`,
      transform: `rotate(297deg)`,
      zIndex: 100,
    },
  ];

  return (
    <div>
      <canvas
        id="canvas"
        width={width}
        height={height}
        ref={canvasRef}
      ></canvas>

      {round.state === ECrashStates.ROLLING &&
        round.currentMultiplier > 1.02 && (
          <NextImage.default
            width={338}
            height={198}
            style={{
              position: "absolute",
              left: `${lastPoint.x - 250}px`,
              top: `${lastPoint.y - yOffset}px`,
              transform: `rotate(${-lastAngle}deg)`,
              zIndex: 100,
            }}
            src="/assets/img/games/crash/rocket-csgold.gif"
            alt="Rocket"
          />
        )}

      {round.state === ECrashStates.CRASHED && (
        <div>
          {visibleImages.map(
            (isVisible, index) =>
              isVisible && (
                <div
                  key={`explosion${index + 1}`}
                  style={{
                    position: "absolute",
                    ...imageStyles[index], // Spread the dynamic styles for each image
                  }}
                >
                  <img
                    width={250}
                    height={250}
                    src="/assets/img/games/crash/explosion.gif"
                    alt={`Explosion${index + 1}`}
                  />
                </div>
              )
          )}
        </div>
      )}
    </div>
  );
});

export { CrashCanvas };
