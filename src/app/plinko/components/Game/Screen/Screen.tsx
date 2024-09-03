"use client";

import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { Application, Assets, Graphics, GraphicsContext, Sprite } from "pixi.js";
import "@/app/plinko/components/Game/Screen/Screen.scss";
import { Bets } from "@/app/plinko/components/Game/Bets";

const CANVAS_WIDTH = 1444;
const CANVAS_HEIGHT = 1008;
const PEG_SPACING_X = 80;
const PEG_SPACING_Y = 56;
const PEG_RADIUS = 8;
const PEG_Y_OFFSET = 80;
const PADDING = 0;

const Screen: React.FC = () => {
  const pixiContainerRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<Application | null>(null);
  const [selectedMode, setSelectedMode] = useState("normal");
  const [selectedRows, setSelectedRows] = useState(16);

  const multiplier = useMemo(() => ({
    cursed: {
      8: [3, 0.225, 0.125, 0.05, 0],
      10: [3, 0.35, 0.2, 0.2, 0.15, 0],
      12: [3, 0.5, 0.2, 0.2, 0.2, 0.15, 0.1],
      14: [3, 0.5, 0.35, 0.3, 0.25, 0.2, 0.15, 0.1],
      16: [3, 0.6, 0.35, 0.35, 0.25, 0.2, 0.15, 0.1, 0.1],
    },
    fiftyfifty: {
      8: [1.8, 0, 2, 0, 2],
      10: [1.79, 0, 2, 0, 2, 0],
      12: [1.77, 0, 2, 0, 2, 0, 2],
      14: [1.75, 0, 2, 0, 2, 0, 2, 0],
      16: [1.73, 0, 2, 0, 2, 0, 2, 0, 2],
    },
    normal: {
      8: [0.38, 0.67, 1.25, 2.88, 12.5],
      10: [0.38, 0.58, 1.34, 1.92, 4.8, 21.1],
      12: [0.29, 0.58, 1.06, 1.92, 3.84, 10.6, 31.7],
      14: [0.19, 0.48, 0.96, 1.82, 3.84, 6.72, 14.4, 55.6],
      16: [0.29, 0.48, 0.96, 1.44, 2.88, 4.8, 9.6, 39.3, 105.5],
    },
  }), []);

  const payouts = useMemo(() => {
    const modeMultipliers = multiplier[selectedMode][selectedRows];
    return [...modeMultipliers.slice(1).reverse(), ...modeMultipliers];
  }, [selectedMode, selectedRows, multiplier]);

  const { scale, offsetX, offsetY, scaledPegSpacingX, scaledPegSpacingY, scaledPegRadius } = useMemo(() => {
    const totalHeight = (selectedRows - 1) * PEG_SPACING_Y + PEG_Y_OFFSET - 64;
    const maxRowWidth = (selectedRows + 1) * PEG_SPACING_X + 64;
    const availableWidth = CANVAS_WIDTH - 2 * PADDING;
    const availableHeight = CANVAS_HEIGHT - 2 * PADDING;
    const scaleX = availableWidth / maxRowWidth;
    const scaleY = availableHeight / totalHeight;
    const scale = Math.min(scaleX, scaleY);

    return {
      scale,
      offsetX: PADDING + (availableWidth - maxRowWidth * scale) / 2,
      offsetY: PADDING + (availableHeight - totalHeight * scale) / 2,
      scaledPegSpacingX: PEG_SPACING_X * scale,
      scaledPegSpacingY: PEG_SPACING_Y * scale,
      scaledPegRadius: PEG_RADIUS * scale,
    };
  }, [selectedRows]);

  const renderPegs = useCallback(() => {
    if (!appRef.current?.stage) return;

    const pegContext = new GraphicsContext();
    const pegs = [];

    for (let i = selectedRows - 1; i >= 0; i--) {
      const pegsInRow = selectedRows + 2 - i;
      const rowWidth = (pegsInRow - 1) * scaledPegSpacingX;
      const rowOffsetX = offsetX + (CANVAS_WIDTH - 2 * PADDING - rowWidth) / 2;
      const yPos = offsetY + (selectedRows - 1 - i) * scaledPegSpacingY;

      const row = [];
      for (let j = 0; j < pegsInRow; j++) {
        const xPos = rowOffsetX + j * scaledPegSpacingX;
        pegContext.circle(xPos, yPos, scaledPegRadius).fill(0xffffff);
        row.push({ x: xPos, y: yPos });
      }
      pegs.push(row);
    }

    appRef.current?.stage.addChild(new Graphics(pegContext));
    return pegs;
  }, [selectedRows, offsetX, offsetY, scaledPegSpacingX, scaledPegSpacingY, scaledPegRadius]);

  const renderPayouts = useCallback(() => {
    if (!appRef.current?.stage) return;

    const payoutContext = new GraphicsContext();
    const pegsInRow = selectedRows + 2;
    const rowWidth = (pegsInRow - 1) * scaledPegSpacingX;
    const rowOffsetX = offsetX + (CANVAS_WIDTH - 2 * PADDING - rowWidth) / 2;

    payouts.forEach((payout, index) => {
      payoutContext
          .rect(
              index * scaledPegSpacingX + rowOffsetX,
              CANVAS_HEIGHT - 50,
              scaledPegSpacingX - 1,
              20
          )
          .fill(0xffffff);
    });

    appRef.current?.stage.addChild(new Graphics(payoutContext));
  }, [payouts, selectedRows, offsetX, scaledPegSpacingX]);

  const dropBall = useCallback(async (result: number) => {
    if (!appRef.current?.stage) return;

    const ballTexture = await Assets.load("/assets/img/games/plinko/ball.svg");
    const ballSprite = new Sprite(ballTexture);

    ballSprite.anchor.set(0.5);
    ballSprite.x = CANVAS_WIDTH / 2;
    ballSprite.y = 20;

    appRef.current?.stage.addChild(ballSprite);

    const path = [];
    let animatedPath = []
    let currentRow = 0;
    // let currentIndex = result < selectedRows + 2 ? (result + (Math.random() < 0.5 ? 1 : 0)) : result - (Math.random() < 0.5 ? 1 : 0);
    let currentIndex = result - (Math.random() < 0.5 ? 1 : 0);

    while (currentRow < selectedRows) {
      path.push({ row: currentRow, index: currentIndex });
      const direction = Math.random() < 0.5 ? -1 : 0;
      currentIndex = Math.max(0, Math.min(currentIndex + direction, selectedRows - currentRow));
      currentRow++;
    }

    path.forEach(({ row, index }) => {
      const pegsInRow = selectedRows + 2 - row;
      const rowWidth = (pegsInRow - 1) * scaledPegSpacingX;
      const rowOffsetX = (CANVAS_WIDTH - 2 * PADDING - rowWidth) / 2;
      const yPos = offsetY + (selectedRows - 1 - row) * scaledPegSpacingY;
      const xPos = rowOffsetX + index * scaledPegSpacingX;
      animatedPath.push({ x: xPos, y: yPos });
      // const dot = new GraphicsContext();
      // dot.circle(xPos, yPos, scaledPegRadius).fill(0xff0000);
      // appRef.current?.stage.addChild(new Graphics(dot));

    });

    



    // use animatedPath and ticker to animate the ball falling on each peg

    console.log("Calculated path:", animatedPath);
    console.log("Result:", path);
  }, [selectedRows, offsetY, scaledPegSpacingX, scaledPegSpacingY, scaledPegRadius]);

  useEffect(() => {
    const initApp = async () => {
      if (!pixiContainerRef.current) return;

      const app = new Application();
      await app.init({
        resolution: window.devicePixelRatio || 1,
        width: CANVAS_WIDTH,
        height: CANVAS_HEIGHT,
        backgroundColor: 0x11111c,
      });

      pixiContainerRef.current.appendChild(app.canvas);
      appRef.current = app;

      renderPegs();
      renderPayouts();
      app.start();
    };

    initApp();

    return () => {
      if (appRef.current) {
        appRef.current?.destroy(true, { children: true, texture: true });
        appRef.current = null;
      }
    };
  }, [renderPegs, renderPayouts]);

  useEffect(() => {
    if (appRef.current?.stage) {
      appRef.current?.stage.removeChildren();
      renderPegs();
      renderPayouts();
    }
  }, [selectedRows, selectedMode, renderPegs, renderPayouts]);

  const handleToggleMode = useCallback((mode: string) => {
    setSelectedMode(mode);
  }, []);

  const handleToggleRows = useCallback((rows: number) => {
    setSelectedRows(rows);
  }, []);

  const handlePlaceBet = useCallback(() => {
    const tempDropIndex = 7; // RESULT
    dropBall(tempDropIndex);
  }, [dropBall]);

  return (
      <>
        <div ref={pixiContainerRef} className="screen"></div>
        <Bets
            placeBet={handlePlaceBet}
            toggleMode={handleToggleMode}
            toggleRows={handleToggleRows}
            rows={selectedRows}
            mode={selectedMode}
        />
      </>
  );
};

export { Screen };
