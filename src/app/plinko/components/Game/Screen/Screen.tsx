import Matter from "matter-js";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

import { Bets } from "@/app/plinko/components/Game/Bets";
import { createPayoutTexture } from "@/app/plinko/utils/createPayoutTexture";
import { plinkoPayoutToColor } from "@/app/plinko/utils/plinkoPayoutToColor";
import { runBallAnimation } from "@/app/plinko/utils/runBallAnimation";
import { Switch } from "@/components/Switch";
import { Icons } from "@/constants/icons";
import { useAppContext } from "@/contexts/AppContext";
import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";
import { multipliers } from "@/features/plinko/constants";
import type { IBetResponse } from "@/features/plinko/types";

import { History } from "../../History";

const ratio = 1.5;

const pegSpacing = ratio * 40;
const pegRadius = ratio * 5;
const ballRadius = ratio * 9;

const gravity = 0.2;
const horizontalFriction = 0.6;
const verticalFriction = 0.8;

const maxRows = 16;

const Screen = () => {
  const { fontFamily, playSound, isSiteLoading } = useAppContext();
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
  const [engine] = useState<Matter.Engine>(Matter.Engine.create());
  const [payouts, setPayouts] = useState<number[]>([]);
  const [showHistory, setShowHistory] = useState(true);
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
    const { Render } = Matter;
    const { World } = Matter;
    const { Bodies } = Matter;
    const { Runner } = Matter;

    const maxCanvasWidth = (maxRows + 2) * pegSpacing;
    const maxCanvasHeight = maxRows * pegSpacing + pegSpacing * 1.5;

    const render = Render.create({
      element: sceneRef.current!,
      engine,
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
              render: { fillStyle: "#FFF" },
              collisionFilter: {
                mask: 1,
              },
            },
          ),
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
              `${multiplier.toFixed(2)}x`,
              pegSpacing - 5,
              40,
              plinkoPayoutToColor(multiplier, 1),
              plinkoPayoutToColor(multiplier, 0),
              fontFamily,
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
  }, [engine, rows, payouts, maxWidth, fontFamily, isSiteLoading]);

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
        bet,
      );

      previousBetRef.current = bet;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
        socialBallRound,
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    <div className="relative flex h-[80vh] w-full flex-col items-center justify-center gap-8 rounded-xl p-4">
      <div
        className={twMerge(
          "flex size-full w-3/4 items-center justify-start gap-4",
          showHistory && "w-full",
        )}
      >
        <div
          className={twMerge(
            "relative flex h-full w-full flex-col items-center justify-center gap-4 rounded-xl border border-gray-17 bg-dark-secondary transition-all duration-500",
            isSiteLoading && "animate-pulse !bg-skeleton-gray",
            showHistory && "w-3/4",
          )}
        >
          {!isSiteLoading && (
            <>
              <div className="fle-col absolute right-0 top-0 items-end p-3">
                {userHistory.map((round, index) => {
                  const texture = createPayoutTexture(
                    round.multiplier ? `${round.multiplier.toFixed(2)}x` : "",
                    75,
                    37.5,
                    plinkoPayoutToColor(round.multiplier ?? 1, 1),
                    plinkoPayoutToColor(round.multiplier ?? 1, 0),
                    fontFamily,
                  );

                  return (
                    <Image
                      width={56.25}
                      height={28.125}
                      key={index}
                      src={texture}
                      alt={`Payout: ${round.multiplier}`}
                      className="mb-2"
                    />
                  );
                })}
              </div>

              <div className="absolute left-0 top-0 z-[999] flex items-center gap-3 px-3 py-4 text-white">
                <span className="flex items-center justify-between whitespace-nowrap">
                  Social Balls
                </span>
                <Switch
                  checked={socialBalls}
                  onChange={() => setSocialBalls((prev) => !prev)}
                />
              </div>

              <div
                className={twMerge(
                  "absolute -right-3 top-2/3 flex size-8 items-center justify-center rounded-md border-gray-17 bg-gray-secondary text-white transition-all duration-500",
                  showHistory ? "-right-3" : "-right-4 rotate-180",
                )}
                onClick={() => setShowHistory((prev) => !prev)}
              >
                <Icons.Collapse />
              </div>

              <div ref={sceneRef} />
            </>
          )}
        </div>
        {showHistory && (
          <>
            <div
              className={twMerge(
                "relative flex h-full rounded-xl border border-gray-17 bg-dark-secondary p-2 transition-all duration-500",
                showHistory ? "w-1/4" : "w-0",
                isSiteLoading && "animate-pulse !bg-skeleton-gray",
              )}
            >
              {!isSiteLoading && <History />}
            </div>
          </>
        )}
      </div>
      <Bets placeBet={placeBet} />
    </div>
  );
};

export { Screen };
