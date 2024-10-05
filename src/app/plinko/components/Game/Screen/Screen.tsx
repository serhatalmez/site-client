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
import { plinkoPayoutToColor } from "@/app/plinko/utils/plinkoPayoutToColor";

// const CANVAS_WIDTH = 1444;
// const CANVAS_HEIGHT = 1008;
// const PEG_SPACING_X = 80;
// const PEG_SPACING_Y = 56;
// const PEG_RADIUS = 8;
// const PEG_Y_OFFSET = 80;
// const PADDING = 0;

const multipliers = {
  [EPlinkoMode.EASY]: {
    8: [2.0, 1.5, 1.2, 1.0, 0.8],
    10: [2.5, 1.8, 1.4, 1.2, 1.0, 0.8],
    12: [3.0, 2.0, 1.6, 1.2, 1.0, 0.8, 0.6],
    14: [3.5, 2.5, 1.8, 1.4, 1.2, 1.0, 0.8, 0.6],
    16: [4.0, 3.0, 2.0, 1.6, 1.2, 1.0, 0.8, 0.6, 0.5],
  },
  [EPlinkoMode.MEDIUM]: {
    8: [3.0, 2.0, 1.2, 0.8, 0.5],
    10: [4.0, 2.5, 1.5, 1.0, 0.7, 0.5],
    12: [5.0, 3.0, 2.0, 1.2, 0.8, 0.6, 0.4],
    14: [6.0, 3.5, 2.5, 1.5, 1.0, 0.7, 0.5, 0.3],
    16: [7.0, 4.0, 3.0, 2.0, 1.2, 0.8, 0.6, 0.4, 0.2],
  },
  [EPlinkoMode.HARD]: {
    8: [5.0, 3.0, 1.5, 0.8, 0.4],
    10: [7.0, 4.0, 2.0, 1.0, 0.5, 0.3],
    12: [10.0, 5.0, 2.5, 1.2, 0.6, 0.4, 0.2],
    14: [15.0, 7.0, 3.0, 1.5, 0.7, 0.5, 0.3, 0.1],
    16: [20.0, 10.0, 5.0, 2.0, 1.0, 0.6, 0.4, 0.2, 0.1],
  },
};

// const Screen: React.FC = () => {
//   const { placeBet, hashedServerSeed } = usePlinkoContext();
//   const { me } = useAppContext();

//   const pixiContainerRef = useRef<HTMLDivElement>(null);

//   const appRef = useRef<Application | null>(null);
//   const { fontFamily } = useAppContext();

//   const [selectedRows, setSelectedRows] = useState<8 | 10 | 12 | 14 | 16>(16);
//   const [selectedMode, setSelectedMode] = useState<EPlinkoMode>(
//     EPlinkoMode.EASY
//   );

//   const [payouts, setPayouts] = useState<number[]>([]);

//   useEffect(() => {
//     const modeMultipliers = multipliers[selectedMode][selectedRows];

//     const firstHalf = modeMultipliers.slice(0, modeMultipliers.length - 1);

//     setPayouts([
//       ...firstHalf,
//       modeMultipliers[modeMultipliers.length - 1],
//       ...[...firstHalf].reverse(),
//     ]);
//   }, [selectedMode, selectedRows]);

//   const {
//     scale,
//     offsetX,
//     offsetY,
//     scaledPegSpacingX,
//     scaledPegSpacingY,
//     scaledPegRadius,
//   } = useMemo(() => {
//     const totalHeight = (selectedRows - 1) * PEG_SPACING_Y + PEG_Y_OFFSET - 64;
//     const maxRowWidth = (selectedRows + 1) * PEG_SPACING_X + 64;
//     const availableWidth = CANVAS_WIDTH - 2 * PADDING;
//     const availableHeight = CANVAS_HEIGHT - 2 * PADDING;
//     const scaleX = availableWidth / maxRowWidth;
//     const scaleY = availableHeight / totalHeight;
//     const scale = Math.min(scaleX, scaleY);

//     return {
//       scale,
//       offsetX: PADDING + (availableWidth - maxRowWidth * scale) / 2,
//       offsetY: PADDING + (availableHeight - totalHeight * scale) / 2,
//       scaledPegSpacingX: PEG_SPACING_X * scale,
//       scaledPegSpacingY: PEG_SPACING_Y * scale,
//       scaledPegRadius: PEG_RADIUS * scale,
//     };
//   }, [selectedRows]);

//   const renderPegs = useCallback(() => {
//     if (!appRef.current?.stage) return;

//     const pegContext = new GraphicsContext();
//     const pegs = [];

//     for (let i = selectedRows - 1; i >= 0; i--) {
//       const pegsInRow = selectedRows + 2 - i;
//       const rowWidth = (pegsInRow - 1) * scaledPegSpacingX;
//       const rowOffsetX = offsetX + (CANVAS_WIDTH - 2 * PADDING - rowWidth) / 2;
//       const yPos = offsetY + (selectedRows - 1 - i) * scaledPegSpacingY;

//       const row = [];
//       for (let j = 0; j < pegsInRow; j++) {
//         const xPos = rowOffsetX + j * scaledPegSpacingX;
//         pegContext.circle(xPos, yPos, scaledPegRadius).fill(0xffffff);
//         row.push({ x: xPos, y: yPos });
//       }
//       pegs.push(row);
//     }

//     appRef.current?.stage.addChild(new Graphics(pegContext));
//     return pegs;
//   }, [
//     selectedRows,
//     offsetX,
//     offsetY,
//     scaledPegSpacingX,
//     scaledPegSpacingY,
//     scaledPegRadius,
//   ]);

//   const renderPayouts = useCallback(() => {
//     if (!appRef.current?.stage) return;

//     const payoutContext = new GraphicsContext();

//     const pegsInRow = selectedRows + 2;
//     const rowWidth = (pegsInRow - 1) * scaledPegSpacingX;
//     const rowOffsetX = offsetX + (CANVAS_WIDTH - 2 * PADDING - rowWidth) / 2;

//     payouts.forEach((payout: number, index: number) => {
//       const payoutColor = plinkoPayoutToColor(payout, 0);
//       const payoutTextColor = plinkoPayoutToColor(payout, 1);

//       const payoutText = new Text({
//         text: payout.toFixed(2) + "x",
//         style: {
//           fill: payoutTextColor,
//           fontSize: 20,
//           fontFamily,
//           fontWeight: "bold",
//         },
//       });

//       payoutContext
//         .roundRect(
//           index * scaledPegSpacingX + rowOffsetX,
//           CANVAS_HEIGHT - 50,
//           scaledPegSpacingX - 5,
//           40,
//           4
//         )
//         .fill(payoutColor);

//       payoutText.anchor.set(0.52);
//       payoutText.y = CANVAS_HEIGHT - 30;
//       payoutText.x =
//         index * scaledPegSpacingX + rowOffsetX + scaledPegSpacingX / 2;

//       appRef.current?.stage.addChild(payoutText);
//     });

//     appRef.current?.stage.addChild(new Graphics(payoutContext));
//   }, [selectedRows, scaledPegSpacingX, offsetX, payouts, fontFamily]);

//   const calculatePegPosition = useCallback(
//     (rowIndex: number, xIndex: number) => {
//       const pegsInRow = selectedRows + 2 - rowIndex;
//       const rowWidth = (pegsInRow - 1) * scaledPegSpacingX;
//       const rowOffsetX = offsetX + (CANVAS_WIDTH - 2 * PADDING - rowWidth) / 2;

//       const xPos = rowOffsetX + xIndex * scaledPegSpacingX;
//       const yPos = offsetY + rowIndex * scaledPegSpacingY;

//       return { x: xPos, y: yPos };
//     },
//     [selectedRows, scaledPegSpacingX, scaledPegSpacingY, offsetX, offsetY]
//   );

//   const animateBall = useCallback((ballSprite, animatedPath) => {
//     const totalDuration = 5000;
//     let startTime: number | null = null;
//     const frames = animatedPath.length;

//     const ticker = new Ticker();

//     ticker.add(() => {
//       if (!startTime) startTime = performance.now();

//       const elapsedTime = performance.now() - startTime;
//       const progress = Math.min(elapsedTime / totalDuration, 1);

//       const currentIndex = Math.floor(progress * (frames - 1));
//       const nextIndex = Math.min(currentIndex + 1, frames - 1);

//       const currentPos = animatedPath[currentIndex];
//       const nextPos = animatedPath[nextIndex];

//       // Linear interpolation
//       const lerpProgress = (progress * (frames - 1)) % 1;
//       ballSprite.x = currentPos.x + (nextPos.x - currentPos.x) * lerpProgress;
//       ballSprite.y = currentPos.y + (nextPos.y - currentPos.y) * lerpProgress;

//       // Optional: Add rotation or other effects

//       if (progress >= 1) {
//         ticker.stop();
//         console.log("Ball has reached its destination.");
//       }
//     });

//     ticker.start();
//   }, []);

//   const dropBall = useCallback(
//     async (path: ("L" | "R")[]) => {
//       if (!appRef.current?.stage) {
//         console.log("Stage is not ready. Ball's debut postponed!");
//         return;
//       }

//       // Load the ball texture
//       const ballTexture = await Assets.load(me?.avatar ?? "");
//       const ballSprite = new Sprite(ballTexture);

//       // Set ball properties
//       ballSprite.width = 96 * scale;
//       ballSprite.height = 96 * scale;
//       ballSprite.anchor.set(0.5);

//       // Initial ball position at the top center
//       ballSprite.x = CANVAS_WIDTH / 2;
//       ballSprite.y = offsetY - scaledPegSpacingY;

//       appRef.current.stage.addChild(ballSprite);

//       // Calculate the animated path based on the ticket path
//       const animatedPath = [];
//       let xIndex = Math.floor((selectedRows + 1) / 2); // Start from the middle peg

//       for (let row = 0; row < selectedRows; row++) {
//         const direction = path[row];

//         // Update xIndex based on the direction
//         if (direction === "L") {
//           xIndex -= 0.5;
//         } else if (direction === "R") {
//           xIndex += 0.5;
//         }

//         // Calculate peg positions
//         const { x, y } = calculatePegPosition(row, xIndex);
//         animatedPath.push({ x, y });
//       }

//       // Add the final position at the payout area
//       const finalX = offsetX + xIndex * scaledPegSpacingX;
//       animatedPath.push({ x: finalX, y: CANVAS_HEIGHT - 50 });

//       // Animation logic
//       animateBall(ballSprite, animatedPath);
//     },
//     [
//       appRef,
//       selectedRows,
//       offsetX,
//       offsetY,
//       scale,
//       scaledPegSpacingX,
//       scaledPegSpacingY,
//       calculatePegPosition,
//       animateBall,
//     ]
//   );

//   useEffect(() => {
//     const initApp = async () => {
//       if (!pixiContainerRef.current) return;

//       const app = new Application();
//       await app.init({
//         resolution: window.devicePixelRatio || 1,
//         width: CANVAS_WIDTH,
//         height: CANVAS_HEIGHT,
//         backgroundColor: 0x11111c,
//       });

//       pixiContainerRef.current.appendChild(app.canvas);
//       appRef.current = app;

//       renderPegs();
//       renderPayouts();
//       app.start();
//     };

//     initApp();

//     return () => {
//       if (appRef.current) {
//         appRef.current?.destroy(true, { children: true, texture: true });
//         appRef.current = null;
//       }
//     };
//   }, [renderPegs, renderPayouts]);

//   useEffect(() => {
//     if (appRef.current?.stage) {
//       appRef.current?.stage.removeChildren();
//       renderPegs();
//       renderPayouts();
//     }
//   }, [selectedRows, selectedMode, renderPegs, renderPayouts]);

//   const handleToggleMode = useCallback((mode: EPlinkoMode) => {
//     setSelectedMode(mode);
//   }, []);

//   const handleToggleRows = useCallback((rows: 8 | 10 | 12 | 14 | 16) => {
//     setSelectedRows(rows);
//   }, []);

//   const handlePlaceBet = useCallback(
//     (amount: number) => {
//       const onBet = async () => {
//         const result = await placeBet(amount, selectedRows, selectedMode);

//         // Use the path from the result
//         dropBall(result.ticket.path);
//       };

//       onBet();
//     },
//     [placeBet, selectedRows, selectedMode, dropBall]
//   );

//   return (
//     <div>
//       <div>Hashed - {hashedServerSeed}</div>
//       <div ref={pixiContainerRef} className="screen"></div>
//       <Bets
//         placeBet={handlePlaceBet}
//         toggleMode={handleToggleMode}
//         toggleRows={handleToggleRows}
//         rows={selectedRows}
//         mode={selectedMode}
//       />
//     </div>
//   );
// };

import { motion } from "framer-motion";

const Screen = () => {
  const { placeBet, bet, rows, mode } = usePlinkoContext();

  const [payouts, setPayouts] = useState<number[]>([]);
  const [balls, setBalls] = useState<
    {
      id: number;
      path: ("L" | "R")[];
      position: { x: number; y: number };
      index: number;
      done: boolean;
    }[]
  >([]);

  useEffect(() => {
    const modeMultipliers = multipliers[mode][rows];

    const firstHalf = modeMultipliers.slice(0, modeMultipliers.length - 1);

    setPayouts([
      ...firstHalf,
      modeMultipliers[modeMultipliers.length - 1],
      ...[...firstHalf].reverse(),
    ]);
  }, [rows, mode]);

  const pegs = [];
  const pegSpacing = 50;

  // Define peg positions for a triangular shape
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col <= row; col++) {
      const offsetX = (rows - row) * (pegSpacing / 2);
      pegs.push({ x: col * pegSpacing + offsetX, y: row * pegSpacing });
    }
  }

  useEffect(() => {
    if (bet?.ticket.path && bet.ticket.path.length > 0) {
      setBalls((prevBalls) => [
        ...prevBalls,
        {
          id: Date.now(),
          path: bet.ticket.path,
          position: {
            x: (rows * pegSpacing) / 2,
            y: 0,
          },
          index: 0,
          done: false,
        },
      ]);
    }
  }, [bet]);

  useEffect(() => {
    const intervals = balls.map((ball) => {
      return setInterval(() => {
        setBalls((prevBalls) =>
          prevBalls.map((b) => {
            if (b.id === ball.id) {
              if (b.index >= b.path.length) {
                return { ...b, done: true };
              }

              const newX =
                b.position.x +
                (b.path[b.index] === "L" ? -pegSpacing / 2 : pegSpacing / 2);
              const newY = b.position.y + pegSpacing;

              return {
                ...b,
                position: { x: newX, y: newY },
                index: b.index + 1,
              };
            }
            return b;
          })
        );
      }, 100);
    });

    return () => intervals.forEach(clearInterval);
  }, [balls]);

  return (
    <div className="plinko-container">
      <div className="screen">
        <svg
          className="plinko-board"
          width={(rows + 1) * pegSpacing}
          height={rows * pegSpacing + 100}
        >
          {pegs.map((peg, index) => (
            <circle
              className="circle"
              key={index}
              cx={peg.x}
              cy={peg.y}
              r={5}
              fill="#1D1D30"
            />
          ))}

          {/* Render Balls */}
          {balls.map((ball) => (
            <motion.circle
              key={ball.id}
              cx={ball.position.x}
              cy={ball.position.y}
              r={10}
              fill="#F6C358"
              transition={{
                duration: 0.3,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Render Multipliers at the Bottom */}
          {payouts.map((multiplier, index) => (
            <text
              key={index}
              x={index * pegSpacing}
              y={rows * pegSpacing + 50}
              textAnchor="middle"
              fontSize="16"
              fill="blue"
            >
              {multiplier}x
            </text>
          ))}
        </svg>
      </div>

      <Bets placeBet={placeBet} />
    </div>
  );
};

export { Screen };
