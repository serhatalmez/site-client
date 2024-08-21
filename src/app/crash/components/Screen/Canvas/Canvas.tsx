import React, {
  useRef,
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";
import SpriteSheet from "@/libraries/SpriteSheet";

import { commafy } from "@/utils/commafy";
import { GameData } from "@/app/crash/components/Screen/Screen";
import { ICrashRound } from "@/contexts/CrashContext/types";
import { useCrashContext } from "@/contexts/CrashContext/CrashContext";

import "@/app/crash/components/Screen/Canvas/Canvas.scss";

interface CrashCanvasProps {
  width: number;
  height: number;
  gameData: GameData;
  rocketSprite: { loading: boolean };
}

const CrashCanvas = forwardRef(function CrashCanvas(
  { width, height, gameData, rocketSprite }: CrashCanvasProps,
  _ref: any
) {
  const { round } = useCrashContext();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const sprites = useRef<{ coin: HTMLImageElement | null }>({
    coin: null,
  }).current;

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

    defs.axisPlotValue.x = defs.axisXMaxValue;
    defs.axisPlotValue.y = defs.axisYMultiplier;

    if (gameData.x > defs.axisPlotValue.x) defs.axisPlotValue.x = gameData.x;
    if (gameData.y > defs.axisPlotValue.y) defs.axisPlotValue.y = gameData.y;
    defs.axisPlotValue.y -= 1;

    defs.plotSize.width = width - 3 * defs.gap;
    defs.plotSize.height = height - 4 * defs.gap;

    defs.increment.width = defs.plotSize.width / defs.axisPlotValue.x;
    defs.increment.height = defs.plotSize.height / defs.axisPlotValue.y;

    defs.currentX = gameData.x * defs.increment.width;
  };

  const drawYAxes = () => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    let yValues = stepValues(gameData.y);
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
    const msSeperation = stepValues(gameData.x);
    let xValueSeperation =
      defs.plotSize.width / (defs.axisPlotValue.x / msSeperation);
    xValueSeperation = Math.max(67, xValueSeperation);

    ctx.lineWidth = 1;
    ctx.strokeStyle = "White";
    ctx.font = "12px Montserrat-500";
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";

    for (
      let ms = 0, counter = 0, i = 0;
      ms < defs.axisPlotValue.x;
      ms += msSeperation, counter++, i++
    ) {
      const seconds = ms / 1000;
      const textWidth = ctx.measureText(seconds + "s").width;
      const drawX = counter * xValueSeperation + defs.origin.x - textWidth / 2;
      const drawY = defs.origin.y + defs.gap / 2;
      ctx.fillText(seconds + "s", drawX, drawY);

      const triangleSize = 10;
      const drawTriangleX = drawX - triangleSize / 2;
      const drawTriangleY = drawY - 15;
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.moveTo(drawTriangleX, drawTriangleY);
      ctx.lineTo(
        drawTriangleX + triangleSize / 2,
        drawTriangleY - triangleSize
      );
      ctx.lineTo(drawTriangleX + triangleSize, drawTriangleY);
      ctx.fill();

      if (i > 100) break;
    }
  };

  const drawAxes = () => {
    drawYAxes();
    drawXAxes();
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

  const drawGraph = () => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    const currentTime = gameData.x;

    ctx.lineWidth = 6;
    ctx.beginPath();
    let x = 0;
    let y = 0;
    lastPoint.x = defs.origin.x;
    lastPoint.y = defs.plotSize.height + defs.extraY;
    setLastAngle(0);
    const tIncrement = currentTime / 90;
    for (let t = 0, i = 0; t <= currentTime; t += tIncrement, i++) {
      if (t + tIncrement >= currentTime) t = currentTime;

      const multiplier = growthFunc(t) - 1;
      y =
        defs.plotSize.height - multiplier * defs.increment.height + defs.extraY;
      x = t * defs.increment.width + defs.origin.x;
      ctx.lineTo(x, y);

      if (t + 10 >= currentTime)
        setLastAngle(Math.atan2(y - lastPoint.y, x - lastPoint.x));
      lastPoint.x = x;
      lastPoint.y = y;

      if (i > 50000) break;
    }

    if (gameData.y < 1.02) return;

    const lineGradient = ctx.createLinearGradient(
      defs.origin.x,
      defs.origin.y,
      x,
      y
    );
    lineGradient.addColorStop(0, "rgba(246, 195, 88, 0)");
    lineGradient.addColorStop(1, "#F6C358");
    ctx.strokeStyle = lineGradient;
    ctx.stroke();

    const cutX = x;
    const cutY = y;

    ctx.lineTo(cutX, cutY);
    ctx.lineTo(cutX, defs.origin.y);
    ctx.lineTo(defs.origin.x, defs.origin.y);

    ctx.save();
    ctx.clip();

    const areaGradient = ctx.createLinearGradient(0, 0, 0, defs.origin.y);
    areaGradient.addColorStop(0, "rgba(246, 195, 88, 0.4)");
    areaGradient.addColorStop(1, "rgba(246, 195, 88, 0.00)");

    ctx.fillStyle = areaGradient;
    ctx.fillRect(0, 0, defs.borders.x, defs.origin.y);
    ctx.restore();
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
    if (!ctx) return;

    if (round.state !== "CRASHED" || spriteSheets.rocketExplosion.completedOnce)
      return;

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
  };

  const getTimeElapsed = (multiplier: number) => {
    let timeElapsed = 0;
    let newMultiplier = multiplier;

    while (newMultiplier > 1) {
      newMultiplier /= 1.006;
      timeElapsed += 100;
    }

    return timeElapsed;
  };

  const drawPlayersCashedOut = () => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    for (const bet of gameData.betsCashedOut) {
      if (bet.cashedOutAt) {
        const imageSize = 32;
        const drawY =
          defs.plotSize.height -
          (bet.cashedOutAt - 1) * defs.increment.height -
          imageSize / 2 +
          defs.extraY;
        const drawX =
          getTimeElapsed(bet.cashedOutAt) * defs.increment.width +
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

        const avatar = new Image();
        avatar.src = bet.avatar;

        ctx.drawImage(avatar, drawX, drawY, imageSize, imageSize);
        ctx.restore();

        ctx.font = "600 15px Montserrat";
        ctx.fillStyle = "#fff";
        ctx.textAlign = "center";

        const multiplierDrawX = middleX;
        const multiplierDrawY = middleY - imageSize + 6;
        ctx.fillText(
          `x${bet.cashedOutAt.toFixed(2)}`,
          multiplierDrawX,
          multiplierDrawY
        );

        ctx.font = "600 14px Montserrat";
        ctx.textAlign = "center";

        const winnings = `+${commafy(
          Math.floor(bet.amount * bet.cashedOutAt)
        )}`;
        const winningsDrawX = middleX;
        const winningsDrawY = middleY - imageSize - 15;

        ctx.fillStyle = "#3CF3B1";
        ctx.fillText(winnings, winningsDrawX, winningsDrawY);
        ctx.drawImage(
          sprites.coin!,
          winningsDrawX + ctx.measureText(winnings).width / 2 + 8,
          winningsDrawY - 15,
          16,
          16
        );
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

  const clear = () => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
  };

  const growthFunc = (t: number) => {
    return Math.E ** (0.00006 * t);
  };

  return (
    <canvas id="canvas" width={width} height={height} ref={canvasRef}></canvas>
  );
});

export { CrashCanvas };
