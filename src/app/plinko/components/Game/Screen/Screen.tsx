"use client";

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
} from "react";
import {
  Application,
  Assets,
  Graphics,
  GraphicsContext,
  Text,
  Sprite,
  Ticker,
} from "pixi.js";
import "@/app/plinko/components/Game/Screen/Screen.scss";
import { Bets } from "@/app/plinko/components/Game/Bets";
import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";
import { EPlinkoMode } from "@/features/plinko/constants";
import { useAppContext } from "@/contexts/AppContext";

const CANVAS_WIDTH = 1444;
const CANVAS_HEIGHT = 1008;
const PEG_SPACING_X = 80;
const PEG_SPACING_Y = 56;
const PEG_RADIUS = 8;
const PEG_Y_OFFSET = 80;
const PADDING = 0;

const payoutColors = (payout: number, id: number) => {
  if (payout >= 2) {
    return id === 1 ? "#f33c3c" : "#f33c3c16";
  } else if (payout < 2 && payout >= 1) {
    return id === 1 ? "#f6c45a" : "#f6c45a16";
  } else {
    return id === 1 ? "#3cf3b1" : "#3cf3b116";
  }
};

const Screen: React.FC = () => {
  const pixiContainerRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<Application | null>(null);
  const [selectedMode, setSelectedMode] = useState<EPlinkoMode>(
    EPlinkoMode.EASY
  );
  const [selectedRows, setSelectedRows] = useState(16);

  const { placeBet } = usePlinkoContext();
  const { fontFamily } = useAppContext();

  const multiplier: Record<EPlinkoMode, Record<number, number[]>> = useMemo(
    () => ({
      [EPlinkoMode.EASY]: {
        8: [3, 0.225, 0.125, 0.05, 0],
        10: [3, 0.35, 0.2, 0.2, 0.15, 0],
        12: [3, 0.5, 0.2, 0.2, 0.2, 0.15, 0.1],
        14: [3, 0.5, 0.35, 0.3, 0.25, 0.2, 0.15, 0.1],
        16: [3, 0.6, 0.35, 0.35, 0.25, 0.2, 0.15, 0.1, 0.1],
      },
      [EPlinkoMode.MEDIUM]: {
        8: [1.8, 0, 2, 0, 2],
        10: [1.79, 0, 2, 0, 2, 0],
        12: [1.77, 0, 2, 0, 2, 0, 2],
        14: [1.75, 0, 2, 0, 2, 0, 2, 0],
        16: [1.73, 0, 2, 0, 2, 0, 2, 0, 2],
      },
      [EPlinkoMode.HARD]: {
        8: [0.38, 0.67, 1.25, 2.88, 12.5],
        10: [0.38, 0.58, 1.34, 1.92, 4.8, 21.1],
        12: [0.29, 0.58, 1.06, 1.92, 3.84, 10.6, 31.7],
        14: [0.19, 0.48, 0.96, 1.82, 3.84, 6.72, 14.4, 55.6],
        16: [0.29, 0.48, 0.96, 1.44, 2.88, 4.8, 9.6, 39.3, 105.5],
      },
    }),
    []
  );

  const payouts = useMemo(() => {
    const modeMultipliers = multiplier[selectedMode][selectedRows];
    return [...modeMultipliers.slice(1).reverse(), ...modeMultipliers];
  }, [selectedMode, selectedRows, multiplier]);

  const {
    scale,
    offsetX,
    offsetY,
    scaledPegSpacingX,
    scaledPegSpacingY,
    scaledPegRadius,
  } = useMemo(() => {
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
  }, [
    selectedRows,
    offsetX,
    offsetY,
    scaledPegSpacingX,
    scaledPegSpacingY,
    scaledPegRadius,
  ]);

  const renderPayouts = useCallback(() => {
    if (!appRef.current?.stage) return;

    const payoutContext = new GraphicsContext();

    const pegsInRow = selectedRows + 2;
    const rowWidth = (pegsInRow - 1) * scaledPegSpacingX;
    const rowOffsetX = offsetX + (CANVAS_WIDTH - 2 * PADDING - rowWidth) / 2;

    payouts.forEach((payout: number, index: number) => {
      const payoutColor = payoutColors(payout, 0);
      const payoutTextColor = payoutColors(payout, 1);

      const payoutText = new Text({
        text: payout.toFixed(2) + "x",
        style: {
          fill: payoutTextColor,
          fontSize: 20,
          fontFamily,
          fontWeight: "bold",
        },
      });

      payoutContext
        .roundRect(
          index * scaledPegSpacingX + rowOffsetX,
          CANVAS_HEIGHT - 50,
          scaledPegSpacingX - 5,
          40,
          4
        )
        .fill(payoutColor);

      payoutText.anchor.set(0.52);
      payoutText.y = CANVAS_HEIGHT - 30;
      payoutText.x =
        index * scaledPegSpacingX + rowOffsetX + scaledPegSpacingX / 2;

      appRef.current?.stage.addChild(payoutText);
    });

    appRef.current?.stage.addChild(new Graphics(payoutContext));
  }, [selectedRows, scaledPegSpacingX, offsetX, payouts, fontFamily]);

  const dropBall = useCallback(
    async (result: number) => {
      if (!appRef.current?.stage) {
        console.log("Stage is not ready. Ball's debut postponed!");
        return;
      }
      const ballTexture = await Assets.load(
        "/assets/img/games/plinko/ball.svg"
      );
      const ballSprite = new Sprite(ballTexture);

      ballSprite.width = 96;
      ballSprite.height = 96;

      ballSprite.anchor.set(0.5);
      ballSprite.x = CANVAS_WIDTH / 2;
      ballSprite.y = 20;

      appRef.current?.stage.addChild(ballSprite);

      let path = [];
      let animatedPath: any[] = [];
      let currentRow = 0;
      let currentIndex = result - (Math.random() < 0.5 ? 1 : 0);

      // Path calculation with a dash of unpredictability
      while (currentRow < selectedRows) {
        path.push({ row: currentRow, index: currentIndex });
        const direction = Math.random() < 0.5 ? -1 : 0;
        currentIndex = Math.max(
          0,
          Math.min(currentIndex + direction, selectedRows - currentRow / 2)
        );
        currentRow++;
      }

      const bounceFactor = 1; // The secret sauce for bounce

      path.forEach(({ row, index }, pathIndex) => {
        const pegsInRow = selectedRows + 2 - row;
        const rowWidth = (pegsInRow - 1) * scaledPegSpacingX;
        const rowOffsetX = (CANVAS_WIDTH - 2 * PADDING - rowWidth) / 2;
        const yPos = offsetY + (selectedRows - 1 - row) * scaledPegSpacingY;
        const xPos = rowOffsetX + index * scaledPegSpacingX;
        if (pathIndex > 0) {
          const prevY = animatedPath[animatedPath.length - 1].y;
          const bounceHeight = (prevY - yPos) * bounceFactor;
          animatedPath.push({ x: xPos, y: yPos - bounceHeight }); // Up we go for the bounce
        }

        animatedPath.push({ x: xPos, y: yPos - 16 }); // And back down we come
      });
      animatedPath.push({ x: CANVAS_WIDTH / 2, y: 10 });
      animatedPath = animatedPath.reverse();
      const payoutIndex = result; // Assuming result directly correlates with payout index
      const payoutX =
        (CANVAS_WIDTH - payouts.length * scaledPegSpacingX) / 2 +
        payoutIndex * scaledPegSpacingX;
      animatedPath.push({
        x: payoutX - scaledPegSpacingX / 2,
        y: CANVAS_HEIGHT - 50,
      }); // Position at the payout level
      // Animation logic with fixed duration
      const totalDuration = 6000; // 6 seconds of fame for our bouncing star
      let startTime: number | null = null;
      const frames = animatedPath.length;

      const ticker = new Ticker();

      ticker.add((delta) => {
        if (!startTime) startTime = performance.now();

        const elapsedTime = performance.now() - startTime;
        const progress = Math.min(elapsedTime / totalDuration, 1);

        const currentIndex = Math.floor(progress * (frames - 1));
        const nextIndex = Math.min(currentIndex + 1, frames - 1);

        const currentPos = animatedPath[currentIndex];
        const nextPos = animatedPath[nextIndex];

        // Smooth movement with lerp
        const lerpProgress = (progress * (frames - 1)) % 1;
        ballSprite.x = currentPos.x + (nextPos.x - currentPos.x) * lerpProgress;
        ballSprite.y = currentPos.y + (nextPos.y - currentPos.y) * lerpProgress;

        if (progress >= 1) {
          ticker.stop();
          ballSprite.rotation = 0; // Stop spinning, we've landed!
          console.log(
            "Ball has reached its destination. Time for the afterparty!"
          );
        }
      });

      ticker.start();
    },
    [
      selectedRows,
      payouts.length,
      scaledPegSpacingX,
      offsetY,
      scaledPegSpacingY,
    ]
  );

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

  const handleToggleMode = useCallback((mode: EPlinkoMode) => {
    setSelectedMode(mode);
  }, []);

  const handleToggleRows = useCallback((rows: number) => {
    setSelectedRows(rows);
  }, []);

  const handlePlaceBet = useCallback(
    (amount: number) => {
      const onBet = async () => {
        const result = await placeBet(
          amount,
          selectedRows,
          selectedMode as EPlinkoMode
        );
        console.log(result.ticket.multiplier);

        const resultsWithIndex = payouts
          .map((payout, index) => ({ payout, index }))
          .filter(({ payout }) => payout === result.ticket.multiplier);

        console.log(resultsWithIndex, payouts);

        const randomResult =
          resultsWithIndex[Math.floor(Math.random() * resultsWithIndex.length)];

        dropBall(randomResult.index);
      };

      onBet();
    },
    [placeBet, selectedRows, selectedMode, payouts, dropBall]
  );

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
