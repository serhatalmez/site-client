import React, {
  useRef,
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";
import SpriteSheet from "@/libraries/SpriteSheet";

import { commafy } from "@/utils/commafy";
import { ICrashRound } from "@/contexts/CrashContext/types";
import { useCrashContext } from "@/contexts/CrashContext/CrashContext";

import "@/app/crash/components/Screen/Canvas/Canvas.scss";

interface CrashCanvasProps {
  width: number;
  height: number;
  rocketSprite: { loading: boolean };
}

const CrashCanvas = forwardRef(function CrashCanvas(
  { width, height, rocketSprite }: CrashCanvasProps,
  _ref: any
) {
  const { round, startingAt } = useCrashContext();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sprites = useRef<{ coin: HTMLImageElement | null }>({
    coin: null,
  }).current;
  const [explosionCompleted, setExplosionCompleted] = useState(false);

  const spriteSheets = useRef<{
    rocket: any;
    rocketExplosion: any;
  }>({
    rocket: null,
    rocketExplosion: null,
  }).current;

  const defs = useRef<any>({
    gap: 50,
    origin: { x: 0, y: 0 },
    borders: { x: 0, y: 0 },
    axisXMaxValue: 1000,
    axisYMultiplier: 5,
    axisPlotValue: { x: 0, y: 0 },
    plotSize: { width: 0, height: 0 },
    increment: { width: 0, height: 0 },
    currentX: 0,
    extraY: 65,
  }).current;

  const lastPoint = useRef({ x: 0, y: 0 }).current;
  const [lastAngle, setLastAngle] = useState(0);

  useImperativeHandle(_ref, () => ({
    renderCanvas,
  }));

  useEffect(() => {
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, height]);

  const init = () => {
    loadSprites();
  };

  const loadSprites = () => {
    sprites.coin = new Image();
    sprites.coin.src = "/assets/img/app/chips.svg";

    spriteSheets.rocket = new SpriteSheet(
      "/assets/img/games/crash/rocket-sprite.png",
      1000 / 60,
      121
    );
    spriteSheets.rocketExplosion = new SpriteSheet(
      "/assets/img/games/crash/rocket-explosion-sprite.png",
      1000 / 60,
      61
    );
  };

  const calculateDefs = () => {
    defs.origin = { x: defs.gap, y: height - defs.gap };
    defs.borders = {
      x: defs.origin.x + width - defs.gap,
      y: defs.gap,
    };

    const currentTime = getTimeElapsed(startingAt);
    const currentMultiplier = growthFunc(currentTime);

    defs.axisPlotValue.x = Math.max(defs.axisXMaxValue, currentTime) / 1000; // Now in milliseconds
    defs.axisPlotValue.y = Math.max(
      defs.axisYMultiplier,
      Math.ceil(currentMultiplier)
    );

    defs.plotSize.width = width - 3 * defs.gap;
    defs.plotSize.height = height - 4 * defs.gap;

    defs.increment.width = defs.plotSize.width / defs.axisPlotValue.x; // Now correct for milliseconds
    defs.increment.height = defs.plotSize.height / (defs.axisPlotValue.y - 1);

    defs.currentX = currentTime * defs.increment.width; // Now correct for milliseconds

    console.log("Calculated defs:", {
      originX: defs.origin.x,
      originY: defs.origin.y,
      axisPlotValueX: defs.axisPlotValue.x,
      axisPlotValueY: defs.axisPlotValue.y,
      incrementWidth: defs.increment.width,
      incrementHeight: defs.increment.height,
      currentX: defs.currentX,
      currentTime: currentTime,
      currentMultiplier: currentMultiplier,
    });
  };

  const drawYAxes = () => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    let yValues = stepValues(round.currentMultiplier - 1);
    yValues = Math.max(1, yValues);

    ctx.lineWidth = 1;
    ctx.strokeStyle = "White";
    ctx.font = "16px Montserrat-600";
    ctx.fillStyle = "#F6C358";
    ctx.textAlign = "center";

    for (let y = yValues, i = 0; y < defs.axisPlotValue.y; y += yValues, i++) {
      const drawY =
        defs.plotSize.height - y * defs.increment.height + defs.extraY;
      ctx.fillText("x" + (y + 1), defs.borders.x - defs.gap / 2, drawY);

      if (i > 100) break;
    }
  };

  const drawXAxes = () => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    if (round.currentMultiplier <= 1.03) return;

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

    // Always show 0s and 1s, then use intervals
    const labelsToShow = [0, 1];
    for (
      let sec = secondInterval;
      sec <= totalTimeInSeconds;
      sec += secondInterval
    ) {
      if (sec > 1) {
        labelsToShow.push(sec);
      }
    }

    labelsToShow.forEach((sec) => {
      const x =
        (sec / totalTimeInSeconds) * defs.plotSize.width + defs.origin.x;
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
    });

    // Draw smaller tick marks for each second
    for (let sec = 0; sec <= totalTimeInSeconds; sec++) {
      const x =
        (sec / totalTimeInSeconds) * defs.plotSize.width + defs.origin.x;

      ctx.beginPath();
      ctx.moveTo(x, defs.origin.y);
      ctx.lineTo(x, defs.origin.y - (labelsToShow.includes(sec) ? 5 : 2));
      ctx.stroke();
    }
  };

  const drawGraph = () => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    const currentTime = getTimeElapsed(startingAt) / 1000; // Convert to seconds

    ctx.beginPath();
    ctx.moveTo(defs.origin.x, defs.origin.y);

    let lastX = defs.origin.x;
    let lastY = defs.origin.y;
    let lastAngleTime = currentTime - 0.01; // 10ms in seconds

    const tIncrement = Math.max(currentTime / 90, 0.001); // Ensure minimum 1ms increment

    for (let t = 0; t <= currentTime; t += tIncrement) {
      const currentT = Math.min(t, currentTime);
      const multiplier = growthFunc(currentT * 1000) - 1; // Convert back to ms for growth function
      const y =
        defs.plotSize.height - multiplier * defs.increment.height + defs.extraY;
      const x = currentT * defs.increment.width + defs.origin.x;

      if (isFinite(x) && isFinite(y)) {
        ctx.lineTo(x, y);

        if (currentT >= lastAngleTime) {
          setLastAngle(Math.atan2(y - lastY, x - lastX));
          lastAngleTime = currentTime;
        }

        lastX = x;
        lastY = y;
        lastPoint.x = x;
        lastPoint.y = y;
      }
    }

    if (
      round.currentMultiplier >= 1.02 &&
      isFinite(defs.origin.x) &&
      isFinite(defs.origin.y) &&
      isFinite(lastX) &&
      isFinite(lastY)
    ) {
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
    } else {
      console.warn("Skipping gradient due to invalid values:", {
        currentMultiplier: round.currentMultiplier,
        originX: defs.origin.x,
        originY: defs.origin.y,
        lastX,
        lastY,
      });
    }
  };

  const drawRocket = () => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    const angle = lastAngle;

    const width = spriteSheets.rocket.image.width;
    const height = 98;

    spriteSheets.rocket.update();
    const frameY = spriteSheets.rocket.frameIndex * height;

    const gap = 20;
    const drawX = lastPoint.x + gap * Math.cos(angle);
    const drawY = lastPoint.y + gap * Math.sin(angle);

    ctx.translate(drawX, drawY);
    ctx.rotate(angle);
    ctx.drawImage(
      spriteSheets.rocket.image,
      0,
      frameY,
      width,
      height,
      -width / 2,
      -height / 2,
      width,
      height
    );
    ctx.rotate(-angle);
    ctx.translate(-drawX, -drawY);
  };

  const drawExplosion = () => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx || round.state !== "CRASHED" || explosionCompleted) return;

    const angle = lastAngle;

    const width = spriteSheets.rocketExplosion.image.width;
    const height = 157;

    spriteSheets.rocketExplosion.update();
    const frameY = spriteSheets.rocketExplosion.frameIndex * height;

    const gap = 20;
    const drawX = lastPoint.x + gap * Math.cos(angle);
    const drawY = lastPoint.y + gap * Math.sin(angle);

    ctx.translate(drawX, drawY);
    ctx.drawImage(
      spriteSheets.rocketExplosion.image,
      0,
      frameY,
      width,
      height,
      -width / 2,
      -height / 2,
      width,
      height
    );
    ctx.translate(-drawX, -drawY);

    // Check if the explosion animation has completed
    if (spriteSheets.rocketExplosion.completedOnce) {
      setExplosionCompleted(true);
    }
  };

  const drawPlayersCashedOut = () => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    for (const userId in round.bets) {
      const bet = round.bets[userId];
      if (bet.cashedOutAt !== undefined && bet.cashedOutAt !== null) {
        const imageSize = 32;
        const drawY =
          defs.plotSize.height -
          (bet.cashedOutAt - 1) * defs.increment.height -
          imageSize / 2 +
          defs.extraY;
        const drawX =
          (getTimeElapsed(bet.cashedOutAt) / 1000) * defs.increment.width +
          defs.origin.x -
          imageSize / 2;

        const middleX = drawX + imageSize / 2;
        const middleY = drawY + imageSize / 2;

        ctx.save();
        ctx.beginPath();
        ctx.arc(middleX, middleY, imageSize / 2, 0, 2 * Math.PI);
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#D1A751";
        ctx.stroke();
        ctx.clip();

        // Draw avatar
        if (bet.avatar) {
          const avatar = new Image();
          avatar.src = bet.avatar;
          avatar.onload = () => {
            ctx.drawImage(avatar, drawX, drawY, imageSize, imageSize);
            ctx.restore();

            // Draw multiplier text
            ctx.font = "600 15px Montserrat";
            ctx.fillStyle = "#fff";
            ctx.textAlign = "center";
            const multiplierDrawX = middleX;
            const multiplierDrawY = middleY - imageSize + 6;
            ctx.fillText(
              `x${bet.cashedOutAt!.toFixed(2)}`,
              multiplierDrawX,
              multiplierDrawY
            );

            // Draw cashed out amount text
            ctx.font = "600 14px Montserrat";
            ctx.textAlign = "center";
            const winnings =
              "+" + commafy(Math.floor(bet.amount * bet.cashedOutAt!));
            const winningsDrawX = middleX;
            const winningsDrawY = middleY - imageSize - 15;
            ctx.fillStyle = "#3CF3B1";
            ctx.fillText(winnings, winningsDrawX, winningsDrawY);

            // Draw coin sprite
            if (sprites.coin) {
              ctx.drawImage(
                sprites.coin,
                winningsDrawX + ctx.measureText(winnings).width / 2 + 8,
                winningsDrawY - 15,
                16,
                16
              );
            }
          };
        } else {
          ctx.restore();
        }
      }
    }
  };
  const renderCanvas = () => {
    calculateDefs();
    clear();
    drawAxes();
    drawGraph();

    drawPlayersCashedOut();
    if (round.state !== "CRASHED") drawRocket();
    drawExplosion();
  };

  const drawAxes = () => {
    drawYAxes();
    drawXAxes();
  };

  const clear = () => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
  };

  const calculateTimeElapsed = () => {
    return Date.now() - startingAt;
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

  const getTimeElapsed = (startingAt: number) => {
    let timeElapsed = Date.now() - startingAt;
    console.log(timeElapsed);
    return timeElapsed;
  };
  useEffect(() => {
    renderCanvas();
  }, [round.currentMultiplier, round.state, width, height]);

  return (
    <canvas id="canvas" width={width} height={height} ref={canvasRef}></canvas>
  );
});

export { CrashCanvas };
