import React, { useEffect, useRef, useState } from "react";

import { Bets } from "@/app/plinko/components/Game/Bets/Bets";

import "@/app/plinko/components/Game/Screen/Screen.scss";

// Define the types for Ball, PegPosition, and PayoutPosition
type Ball = {
  x: number;
  y: number;
  speed: number;
  targetPayoutIndex: number;
  despawnTimer: number | null;
  bouncing?: boolean;
  targetX?: number;
};

type PegPosition = {
  x: number;
  y: number;
};

type PayoutPosition = {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  textColor: string;
  text: string;
};

const Screen: React.FC = () => {
  const [canvasWidth] = useState<number>(2400);
  const [canvasHeight] = useState<number>(1800);
  const [payoutRowHeight] = useState<number>(38);
  const [pegRadius] = useState<number>(12);
  const [pegSpacing] = useState<number>(65);
  const [ballRadius] = useState<number>(24);
  const [ballBounceHeight] = useState<number>(40);
  const [payouts] = useState<number[]>([
    24, 12, 7, 2, 1.5, 1.12, 1.02, 0.52, 0.52, 0.52, 1.02, 1.12, 1.5, 2, 7, 12,
    24,
  ]);
  const [balls, setBalls] = useState<Ball[]>([]);
  const [latestDropped, setLatestDropped] = useState<number[]>([]);
  const [ballSpeed] = useState<number>(5);
  const [highlightedPayout, setHighlightedPayout] = useState<number | null>(
    null
  );
  const [payoutPositions, setPayoutPositions] = useState<PayoutPosition[]>([]);
  const [pegPositions, setPegPositions] = useState<PegPosition[]>([]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d", {
      premultipliedAlpha: false,
    });

    if (ctx) {
      // @ts-ignore: roundRect may not be available in all browsers
      ctxRef.current = ctx;
    }

    const container = containerRef.current;
    if (container && ctxRef.current) {
      ctxRef.current.canvas.style.transformOrigin = "0 0";
      ctxRef.current.canvas.style.width = `${container.offsetWidth}px`;
      ctxRef.current.canvas.style.height = `${container.offsetHeight}px`;

      startGame();
    }

    return () => {
      // Cleanup logic if needed
    };
  }, []);

  const startGame = () => {
    drawPegs();
    drawPayouts();
    animateBalls();
  };

  const drawPegs = () => {
    drawPayouts();
    const numRows = 16;
    const startingPegs = 3;
    const totalWidth = (startingPegs + numRows - 1) * pegSpacing * 2;
    const startX = (canvasWidth - totalWidth) / 2;

    const newPegPositions: PegPosition[] = []; // Clear the array before redrawing pegs

    for (let row = 0; row < numRows; row++) {
      const pegs = startingPegs + row;
      for (let col = 0; col < pegs; col++) {
        const pegX =
          startX + col * pegSpacing * 2 + (numRows - row) * pegSpacing;
        const pegY = row * 90 + 240;

        // Store the peg position in the array
        newPegPositions.push({ x: pegX, y: pegY });

        if (ctxRef.current) {
          ctxRef.current.beginPath();
          ctxRef.current.arc(pegX, pegY, pegRadius, 0, Math.PI * 2);
          ctxRef.current.fillStyle = "#C4C4C4";

          ctxRef.current.fill();
          ctxRef.current.closePath();
        }
      }
    }

    setPegPositions(newPegPositions);
  };

  const drawPayouts = () => {
    const payoutWidth = 124;
    const payoutHeight = 64;
    const payoutY = canvasHeight - payoutRowHeight / 2 - payoutHeight / 2 - 80;

    const numRows = 16;
    const startingPegs = 3;
    const targetRow = numRows - 2;

    const pegs = startingPegs + targetRow;
    const pegSpacingComputed = (canvasWidth - (pegs - 1) * pegSpacing * 2) / 2;

    if (ctxRef.current) {
      ctxRef.current.font = "bold 32px Arial";
      ctxRef.current.textAlign = "center";
      ctxRef.current.textBaseline = "middle";

      const newPayoutPositions: PayoutPosition[] = [];

      for (let i = 0; i < payouts.length; i++) {
        const payoutX = pegSpacingComputed + i * pegSpacing * 2;
        const payoutColor = payoutsColor(payouts[i]);
        const payoutTextColor = payoutsColor(payouts[i], true);
        const payoutText = `x${payouts[i]}`;

        ctxRef.current.fillStyle = payoutColor;
        ctxRef.current.beginPath();
        // @ts-ignore: roundRect may not be available in all browsers
        ctxRef.current.roundRect(
          payoutX - payoutWidth / 2,
          payoutY,
          payoutWidth,
          payoutHeight,
          8
        );
        ctxRef.current.fill();

        ctxRef.current.fillStyle = payoutTextColor;
        ctxRef.current.fillText(
          payoutText,
          payoutX,
          payoutY + payoutHeight / 2
        );

        newPayoutPositions.push({
          x: payoutX,
          y: payoutY,
          width: payoutWidth,
          height: payoutHeight,
          color: payoutColor,
          textColor: payoutTextColor,
          text: payoutText,
        });
      }

      setPayoutPositions(newPayoutPositions);
    }
  };

  const drawBall = (ball: Ball) => {
    if (ctxRef.current) {
      const gradient = ctxRef.current.createRadialGradient(
        ball.x,
        ball.y,
        0,
        ball.x,
        ball.y,
        ballRadius
      );
      gradient.addColorStop(0, "#F6C358");
      gradient.addColorStop(1, "#C78700");

      ctxRef.current.save();
      ctxRef.current.beginPath();
      ctxRef.current.arc(ball.x, ball.y, ballRadius, 0, Math.PI * 2);
      ctxRef.current.fillStyle = gradient;
      ctxRef.current.fill();
      ctxRef.current.closePath();
      ctxRef.current.restore();
    }
  };

  const dropBall = () => {
    const targetPayoutIndex = Math.floor(Math.random() * payouts.length);
    setBalls((prevBalls) => [
      ...prevBalls,
      {
        x: canvasWidth / 2,
        y: -20,
        speed: ballSpeed,
        targetPayoutIndex: targetPayoutIndex,
        despawnTimer: null,
      },
    ]);
  };

  const animateBalls = () => {
    if (ctxRef.current) {
      ctxRef.current.clearRect(0, 0, canvasWidth, canvasHeight);
    }
    drawPegs();

    balls.forEach((ball, i) => {
      ball.y += ball.speed;

      // Check if the ball has reached the payout section
      if (ball.y >= payoutPositions[0].y - ballRadius) {
        const payoutIndex = Math.floor(
          (ball.x - payoutPositions[0].x + pegSpacing) / (pegSpacing * 2)
        );
        if (payoutIndex >= 0 && payoutIndex < payouts.length) {
          ball.targetPayoutIndex = payoutIndex;

          // Check if the ball is within the payout section
          if (
            ball.y >= payoutPositions[0].y &&
            ball.y <= payoutPositions[0].y + ballRadius
          ) {
            setHighlightedPayout(payoutIndex);

            // Remove the ball from the balls array
            setBalls((prevBalls) =>
              prevBalls.filter((_, index) => index !== i)
            );

            // Update the latestDropped array
            setLatestDropped((prevLatestDropped) => {
              const updatedDropped = [
                payouts[ball.targetPayoutIndex],
                ...prevLatestDropped,
              ];
              return updatedDropped.length > 3
                ? updatedDropped.slice(0, 3)
                : updatedDropped;
            });

            return; // Skip the rest of the loop for this ball
          }
        }
      }

      // Check for collision with pegs
      for (const peg of pegPositions) {
        const dx = ball.x - peg.x;
        const dy = ball.y - peg.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance <= ballRadius + pegRadius) {
          // Collision detected, determine the bounce direction
          const targetPayout = payoutPositions[ball.targetPayoutIndex];
          const bounceDirection =
            ball.x < targetPayout.x ? -1 : ball.x > targetPayout.x ? 1 : 0;

          ball.x += bounceDirection * pegSpacing;
          break;
        }
      }

      // Check if the ball needs to bounce
      if (ball.bouncing && ball.targetX !== undefined) {
        ball.x += (ball.targetX - ball.x) / ballBounceHeight;
        if (Math.abs(ball.targetX - ball.x) < 1) {
          ball.bouncing = false;
        }
      }

      drawBall(ball);
    });

    requestAnimationFrame(animateBalls);
  };

  const payoutsColor = (payout: number, text = false): string => {
    if (payout >= 24) {
      return text ? "#F6C358" : "#5E4A29";
    }
    if (payout >= 7) {
      return text ? "#6BAA77" : "#2C4A2D";
    }
    if (payout >= 2) {
      return text ? "#EC3E49" : "#77222A";
    }
    return text ? "#C4C4C4" : "#5C5C5C";
  };

  return (
    <div className="scoped-class-pages-games-plinko-screen">
      <div className="plinko-screen">
        <div className="plinko-screen-container" ref={containerRef}>
          <div className="latest-dropped">
            {latestDropped.map((payout, index) => (
              <div key={index} className="plinko-screen-payout">
                {payout}
              </div>
            ))}
          </div>
          <canvas
            ref={canvasRef}
            width={canvasWidth}
            height={canvasHeight}
          ></canvas>
        </div>

        <Bets />
      </div>
    </div>
  );
};

export { Screen };
