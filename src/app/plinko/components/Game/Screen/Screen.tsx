import React, { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";
import { EPlinkoMode } from "@/features/plinko/constants";
import "@/app/plinko/components/Game/Screen/Screen.scss";
import { plinkoPayoutToColor } from "@/app/plinko/utils/plinkoPayoutToColor";
import { Bets } from "@/app/plinko/components/Game/Bets";
import { useAppContext } from "@/contexts/AppContext";
import { runBallAnimation } from "@/app/plinko/utils/runBallAnimation";
import { createPayoutTexture } from "@/app/plinko/utils/createPayoutTexture";
import Image from "next/image";
import { Button } from "@/components/Button";
import { IBetResponse } from "@/features/plinko/types";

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

const ratio = 1.5;

const pegSpacing = ratio * 40;
const pegRadius = ratio * 5;
const ballRadius = ratio * 9;

const gravity = 0.2;
const horizontalFriction = 0.6;
const verticalFriction = 0.8;

const maxRows = 16;

const Screen = () => {
  const { fontFamily, playSound } = useAppContext();
  const {
    placeBet,
    bet,
    rows,
    mode,
    userHistory,
    updateUserHistory,
    updateHistory,
    socialBalls,
    setSocialBalls,
    socialBallRound,
  } = usePlinkoContext();
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const [engine, setEngine] = useState<Matter.Engine>(Matter.Engine.create());
  const [payouts, setPayouts] = useState<number[]>([]);

  const [maxWidth, setMaxWidth] = useState(0);
  const renderRef = useRef<Matter.Render | null>(null);
  const previousBetRef = useRef<IBetResponse | null>(null);

  useEffect(() => {
    const width = window.innerWidth;

    setMaxWidth(width);
    const updateCanvasSize = () => {
      const width = window.innerWidth;

      setMaxWidth(width);
    };

    window.addEventListener("resize", updateCanvasSize);

    return () => window.removeEventListener("resize", updateCanvasSize);
  }, []);

  useEffect(() => {
    const Render = Matter.Render;
    const World = Matter.World;
    const Bodies = Matter.Bodies;
    const Runner = Matter.Runner;

    const maxCanvasWidth = (maxRows + 2) * pegSpacing;
    const maxCanvasHeight = maxRows * pegSpacing + pegSpacing * 1.5;

    const render = Render.create({
      element: sceneRef.current!,
      engine: engine,
      options: {
        width: maxCanvasWidth,
        height: maxCanvasHeight,
        wireframes: false,
        background: `transparent`,
        hasBounds: true,
      },
    });

    const canvas = document.querySelector("canvas");

    const actualCanvasWidth = (rows + 2) * pegSpacing;

    const scaleFactorWidth = maxCanvasWidth / actualCanvasWidth;

    Matter.Render.lookAt(render, {
      min: { x: 0, y: 0 },
      max: { x: maxCanvasWidth, y: maxCanvasHeight },
    });

    if (canvas) {
      const ratio = maxWidth < 1200 ? 1.1 : 3.2;
      canvas.style.maxWidth = `${maxWidth / ratio}px`;
      canvas.style.scale = `${scaleFactorWidth}`;
      canvas.style.transformOrigin = "left top";
    }

    renderRef.current = render;

    const pegs = [];

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col <= row + 2; col++) {
        const offsetX = (rows - row) * (pegSpacing / 2);
        pegs.push(
          Bodies.circle(
            col * pegSpacing + offsetX,
            row * pegSpacing + pegSpacing,
            pegRadius,
            {
              isStatic: true,
              density: 1,
              restitution: 1,
              friction: 0,
              label: `peg-${row}-${col}`,
              render: { fillStyle: "#9999BB" },
              collisionFilter: {
                mask: 1,
              },
            }
          )
        );
      }
    }

    const payoutBodies = payouts.map((multiplier, index) => {
      const x = index * pegSpacing + pegSpacing;
      const y = rows * pegSpacing + pegSpacing;

      return Bodies.rectangle(x, y, pegSpacing - 5, 40, {
        isStatic: true,
        label: `payout-${index}`,
        render: {
          sprite: {
            texture: createPayoutTexture(
              multiplier.toFixed(2) + "x",
              pegSpacing - 5,
              40,
              plinkoPayoutToColor(multiplier, 1),
              plinkoPayoutToColor(multiplier, 0),
              fontFamily
            ),
            xScale: 1,
            yScale: 1,
          },
        },
      });
    });

    World.add(engine.world, [...pegs, ...payoutBodies]);

    const runner = Runner.create({
      isFixed: true,
    });
    Runner.run(runner, engine);
    Render.run(render);

    return () => {
      if (renderRef.current) {
        Matter.Render.stop(renderRef.current);
        Matter.World.clear(engine.world, false);
        Matter.Engine.clear(engine);
        renderRef.current.canvas.remove();
        renderRef.current.textures = {};
      }
    };
  }, [engine, rows, payouts, maxWidth, fontFamily]);

  useEffect(() => {
    const modeMultipliers = multipliers[mode][rows];
    const firstHalf = modeMultipliers.slice(0, modeMultipliers.length - 1);

    setPayouts([
      ...firstHalf,
      modeMultipliers[modeMultipliers.length - 1],
      ...[...firstHalf].reverse(),
    ]);
  }, [rows, mode]);

  useEffect(() => {
    if (bet?.ticket.position && engine && previousBetRef.current !== bet) {
      runBallAnimation(
        true,
        rows,
        pegSpacing,
        ballRadius,
        pegRadius,
        gravity,
        horizontalFriction,
        verticalFriction,
        engine,
        playSound,
        updateUserHistory,
        updateHistory,
        bet
      );

      previousBetRef.current = bet;
    }
  }, [bet, rows, engine]);

  useEffect(() => {
    if (socialBallRound) {
      runBallAnimation(
        false,
        rows,
        pegSpacing,
        ballRadius,
        pegRadius,
        gravity,
        horizontalFriction,
        verticalFriction,
        engine,
        playSound,
        updateUserHistory,
        updateHistory,
        undefined,
        socialBallRound
      );
    }
  }, [socialBallRound]);

  // ! USED FOR SIMULATING BALLS EVERY X STEPS
  // useEffect(() => {
  //   if (bet?.ticket.path && bet.ticket.path.length > 0 && engine) {
  //     const runBallAnimation = async (
  //       startX: number,
  //       startY: number,
  //       xMaxBound: number,
  //       yMinBound: number,
  //       yMaxBound: number
  //     ) => {
  //       const ballBody = Matter.Bodies.circle(
  //         ((rows + 2) * pegSpacing) / 2,
  //         -pegSpacing / 2,
  //         ballRadius,
  //         {
  //           label: "ball",
  //           render: { fillStyle: "#F6C358" },
  //           isStatic: true,
  //           collisionFilter: {
  //             group: -2,
  //           },
  //         }
  //       );

  //       Matter.World.add(engine.world, [ballBody]);

  //       let vx = 0;
  //       let vy = 0;
  //       let ballReachedPayout = false;
  //       let payoutIndexFound = -1;
  //       const stuckInPegCounter = new Map();

  //       let animationFrameId: number;
  //       const stuckThreshold = 30;

  //       let flag = false;

  //       const pegs = Matter.Composite.allBodies(engine.world).filter((body) =>
  //         body.label.startsWith("peg")
  //       );
  //       const payouts = Matter.Composite.allBodies(engine.world).filter(
  //         (body) => body.label.startsWith("payout")
  //       );

  //       const dropBall = (startX: number, startY: number) => {
  //         Matter.Body.setPosition(ballBody, { x: startX, y: startY });
  //         vx = 0;
  //         vy = 0;
  //       };

  //       dropBall(startX, startY);

  //       const updateBall = async () => {
  //         if (ballReachedPayout && payoutIndexFound !== -1) {
  //           flag = true;
  //           return;
  //         }

  //         vy += gravity;

  //         const nextX = ballBody.position.x + vx;
  //         const nextY = ballBody.position.y + vy;

  //         if (
  //           nextX < 0 ||
  //           nextX > xMaxBound ||
  //           nextY < yMinBound ||
  //           nextY > yMaxBound
  //         ) {
  //           console.log(`Ball went out of bounds at (${startX}, ${startY})`);
  //           Matter.World.remove(engine.world, ballBody);
  //           if (animationFrameId) {
  //             cancelAnimationFrame(animationFrameId);
  //           }
  //           flag = true;
  //           return;
  //         }

  //         pegs.forEach((peg) => {
  //           const dist = Math.hypot(
  //             nextX - peg.position.x,
  //             nextY - peg.position.y
  //           );

  //           if (dist < ballRadius + pegRadius) {
  //             const angle = Math.atan2(
  //               nextY - peg.position.y,
  //               nextX - peg.position.x
  //             );
  //             const speed = Math.sqrt(vx * vx + vy * vy);
  //             vx = Math.cos(angle) * speed * horizontalFriction;
  //             vy = Math.sin(angle) * speed * verticalFriction;

  //             const currentCount = stuckInPegCounter.get(peg.id) || 0;
  //             stuckInPegCounter.set(peg.id, currentCount + 1);

  //             if (currentCount >= stuckThreshold) {
  //               console.log(`Ball was stuck in peg at (${startX}, ${startY})`);
  //               Matter.World.remove(engine.world, ballBody);
  //               if (animationFrameId) {
  //                 cancelAnimationFrame(animationFrameId);
  //               }
  //               flag = true;
  //               return;
  //             }
  //           } else {
  //             stuckInPegCounter.set(peg.id, 0);
  //           }
  //         });

  //         for (const payout of payouts) {
  //           const payoutWidth = payout.bounds.max.x - payout.bounds.min.x;
  //           const payoutHeight = payout.bounds.max.y - payout.bounds.min.y;
  //           if (
  //             nextX > payout.position.x - payoutWidth / 2 &&
  //             nextX < payout.position.x + payoutWidth / 2 &&
  //             nextY + ballRadius > payout.position.y - payoutHeight / 2
  //           ) {
  //             console.log("Ball reached payout:", payouts.indexOf(payout));

  //             Matter.World.remove(engine.world, ballBody);
  //             payoutIndexFound = payouts.indexOf(payout);
  //             ballReachedPayout = true;

  //             await saveRound(startX, startY, rows, payoutIndexFound);

  //             if (animationFrameId) {
  //               cancelAnimationFrame(animationFrameId);
  //             }

  //             flag = true;
  //           }
  //         }

  //         Matter.Body.setPosition(ballBody, { x: nextX, y: nextY });
  //       };

  //       const updateLoop = () => {
  //         if (!flag) {
  //           updateBall();
  //           animationFrameId = requestAnimationFrame(updateLoop);
  //         }
  //       };

  //       updateLoop();

  //       return () => {
  //         Matter.World.remove(engine.world, ballBody);
  //         if (animationFrameId) {
  //           cancelAnimationFrame(animationFrameId);
  //         }
  //       };
  //     };

  //     const startSimulation = async () => {
  //       const startXMin =
  //         ((rows + 2) * pegSpacing) / 2 - pegSpacing - ballRadius;
  //       const startXMax =
  //         ((rows + 2) * pegSpacing) / 2 + pegSpacing + ballRadius;
  //       const stepX = 0.001;

  //       // X bounds and Y bounds based on your criteria
  //       const xMaxBound = (16 + 2) * pegSpacing;
  //       const yMinBound = -pegSpacing * 2;
  //       const yMaxBound = 16 * pegSpacing + pegSpacing * 1.5;

  //       let currentCount = 0;
  //       const spawnY = -pegSpacing;
  //       for (let spawnX = startXMin; spawnX <= startXMax; spawnX += stepX) {
  //         currentCount++;

  //         if (currentCount % 79 === 0) {
  //           await new Promise((resolve) => setTimeout(resolve, 100));
  //         }
  //         await runBallAnimation(
  //           spawnX,
  //           spawnY,
  //           xMaxBound,
  //           yMinBound,
  //           yMaxBound
  //         );
  //       }
  //     };

  //     startSimulation();
  //   }
  // }, [bet, rows, engine]);

  return (
    <div className="scoped-class-pages-games-plinko-screen">
      <div className="user-history">
        {userHistory.map((round, index) => {
          const texture = createPayoutTexture(
            round.multiplier ? round.multiplier.toFixed(2) + "x" : "",
            75,
            37.5,
            plinkoPayoutToColor(round.multiplier ?? 1, 1),
            plinkoPayoutToColor(round.multiplier ?? 1, 0),
            fontFamily
          );

          return (
            <Image
              width={75}
              height={37.5}
              key={index}
              src={texture}
              alt={`Payout: ${round.multiplier}`}
            />
          );
        })}
      </div>

      <div className="toggle-social-balls">
        <Button
          type={`${socialBalls ? "primary" : "secondary"}`}
          onClick={() => setSocialBalls((prev) => !prev)}
        >
          {socialBalls ? "Social Balls" : "Social Balls"}
        </Button>
      </div>

      <div ref={sceneRef}></div>

      <Bets placeBet={placeBet} />
    </div>
  );
};

export { Screen };
