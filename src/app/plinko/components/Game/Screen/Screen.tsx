import React, { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";
import { EPlinkoMode } from "@/features/plinko/constants";
import "@/app/plinko/components/Game/Screen/Screen.scss";
import { Ball } from "@/app/plinko/components/types/Ball";
import { plinkoPayoutToColor } from "@/app/plinko/utils/plinkoPayoutToColor";
import { Bets } from "@/app/plinko/components/Game/Bets";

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

const gravity = 0.1;
const horizontalFriction = 0.8;
const verticalFriction = 0.9;

const maxRows = 16;

const Screen = () => {
  const { placeBet, bet, rows, mode } = usePlinkoContext();
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const [engine, setEngine] = useState<Matter.Engine>();
  const [payouts, setPayouts] = useState<number[]>([]);

  const [maxWidth, setMaxWidth] = useState(0);
  const renderRef = useRef<Matter.Render | null>(null);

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
    const Engine = Matter.Engine;
    const Render = Matter.Render;
    const World = Matter.World;
    const Bodies = Matter.Bodies;
    const Runner = Matter.Runner;

    const engine = Engine.create();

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

    const payoutBodies = payouts.map((multiplier, index) =>
      Bodies.rectangle(
        index * pegSpacing + pegSpacing,
        rows * pegSpacing + pegSpacing,
        pegSpacing,
        20,
        {
          isStatic: true,
          label: `payout-${index}`,
          render: { fillStyle: plinkoPayoutToColor(multiplier, 1) },
        }
      )
    );

    World.add(engine.world, [...pegs, ...payoutBodies]);

    const runner = Runner.create({
      isFixed: true,
    });
    Runner.run(runner, engine);
    Render.run(render);

    setEngine(engine);

    return () => {
      if (renderRef.current) {
        Matter.Render.stop(renderRef.current);
        Matter.World.clear(engine.world, false);
        Matter.Engine.clear(engine);
        renderRef.current.canvas.remove();
        renderRef.current.textures = {};
      }
    };
  }, [rows, payouts, maxWidth]);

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
    if (bet?.ticket.path && bet.ticket.path.length > 0 && engine) {
      const ballBody = Matter.Bodies.circle(
        ((rows + 2) * pegSpacing) / 2,
        -pegSpacing / 2,
        ballRadius,
        {
          label: "ball",
          render: { fillStyle: "#F6C358" },
          isStatic: true,
          collisionFilter: {
            group: -2,
          },
        }
      );

      Matter.World.add(engine.world, [ballBody]);

      let vx = 0;
      let vy = 0;
      let animationFrameId: number;
      let ballReachedPayout = false;

      const pegs = Matter.Composite.allBodies(engine.world).filter((body) =>
        body.label.startsWith("peg")
      );
      const payouts = Matter.Composite.allBodies(engine.world).filter((body) =>
        body.label.startsWith("payout")
      );

      const dropBall = (startX: number, startY: number) => {
        Matter.Body.setPosition(ballBody, { x: startX, y: startY });
        vx = 0;
        vy = 0;
      };

      dropBall(571, -30);

      console.log(
        `${((rows + 2) * pegSpacing) / 2 + pegSpacing / 2 + 1}-${
          -pegSpacing / 2
        }`
      );

      const updateBall = () => {
        if (ballReachedPayout) return;

        vy += gravity;

        const nextX = ballBody.position.x + vx;
        const nextY = ballBody.position.y + vy;

        pegs.forEach((peg) => {
          const dist = Math.hypot(
            nextX - peg.position.x,
            nextY - peg.position.y
          );
          if (dist < ballRadius + pegRadius) {
            const angle = Math.atan2(
              nextY - peg.position.y,
              nextX - peg.position.x
            );
            const speed = Math.sqrt(vx * vx + vy * vy);
            vx = Math.cos(angle) * speed * horizontalFriction;
            vy = Math.sin(angle) * speed * verticalFriction;
          }
        });

        payouts.forEach((payout, index) => {
          const payoutWidth = payout.bounds.max.x - payout.bounds.min.x;
          const payoutHeight = payout.bounds.max.y - payout.bounds.min.y;
          if (
            nextX > payout.position.x - payoutWidth / 2 &&
            nextX < payout.position.x + payoutWidth / 2 &&
            nextY + ballRadius > payout.position.y - payoutHeight / 2
          ) {
            console.log("Ball reached payout:", index);
            Matter.World.remove(engine.world, ballBody);
            ballReachedPayout = true;

            if (animationFrameId) {
              cancelAnimationFrame(animationFrameId);
            }
          }
        });

        Matter.Body.setPosition(ballBody, { x: nextX, y: nextY });
      };

      const updateLoop = () => {
        updateBall();
        animationFrameId = requestAnimationFrame(updateLoop);
      };

      updateLoop();

      return () => {
        Matter.World.remove(engine.world, ballBody);
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
        }
      };
    }
  }, [bet, rows, engine]);

  // useEffect(() => {
  //   if (engine) {
  //     const applyForcesToBalls = () => {
  //       balls.forEach((ball) => {
  //         const ballBody = ball.body;
  //         const pullers = ball.pullers;

  //         let activePullerIndex = ball.activePullerIndex;
  //         let activePuller = pullers[activePullerIndex];

  //         const nextPullerIndex = activePullerIndex + 1;
  //         const nextPuller = pullers[nextPullerIndex] || null;

  //         if (nextPuller && ballBody.position.y >= activePuller.position.y) {
  //           ball.activePullerIndex = nextPullerIndex;
  //           activePuller = pullers[nextPullerIndex];
  //         }

  //         const deltaX = activePuller.position.x - ballBody.position.x;
  //         const deltaY = activePuller.position.y - ballBody.position.y;
  //         const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

  //         let forceMagnitude = 0.001;

  //         const force = {
  //           x: (deltaX / distance) * forceMagnitude,
  //           y: (deltaY / distance) * forceMagnitude,
  //         };

  //         Matter.Body.applyForce(ballBody, ballBody.position, force);
  //         Matter.Body.applyForce(
  //           activePuller,
  //           activePuller.position,
  //           Matter.Vector.neg(force)
  //         );

  //         if (distance < pegSpacing / 3) {
  //           const dampingFactorX = 0.5;
  //           const dampingFactorY = 0.9;

  //           Matter.Body.setVelocity(ballBody, {
  //             x: (ballBody.velocity.x *= dampingFactorX),
  //             y: (ballBody.velocity.y *= dampingFactorY),
  //           });
  //         }
  //       });
  //     };

  //     Matter.Events.on(engine, "beforeUpdate", applyForcesToBalls);

  //     return () => {
  //       Matter.Events.off(engine, "beforeUpdate", applyForcesToBalls);
  //     };
  //   }
  // }, [engine, balls, rows]);

  // useEffect(() => {
  //   if (engine) {
  //     Matter.Events.on(engine, "collisionStart", (event) => {
  //       const pairs = event.pairs;

  //       pairs.forEach((pair) => {
  //         const { bodyA, bodyB } = pair;

  //         if (
  //           bodyA.label.startsWith("peg-") ||
  //           bodyB.label.startsWith("peg-")
  //         ) {
  //           const pegBody = bodyA.label.startsWith("peg-") ? bodyA : bodyB;

  //           const shadowPeg = Matter.Bodies.circle(
  //             pegBody.position.x,
  //             pegBody.position.y,
  //             pegRadius,
  //             {
  //               isStatic: true,
  //               isSensor: true, // Does not interfere with physics
  //               render: {
  //                 fillStyle: "#aaaaaa", // Darker color
  //                 opacity: 0.5, // Semi-transparent
  //               },
  //             }
  //           );

  //           Matter.World.add(engine.world, shadowPeg);

  //           let scale = 1;
  //           const expandRate = 0.05; // Control the speed of the expansion
  //           const scaleLimit = 1.3; // Max expansion size
  //           const animationInterval = setInterval(() => {
  //             if (scale < scaleLimit) {
  //               scale += expandRate;
  //               Matter.Body.scale(shadowPeg, scale, scale);
  //             } else {
  //               // Remove the shadow peg after the animation is done
  //               clearInterval(animationInterval);
  //               Matter.World.remove(engine.world, shadowPeg);
  //             }
  //           }, 25);
  //         }

  //         if (
  //           bodyA.label.startsWith("payout-") ||
  //           bodyB.label.startsWith("payout-")
  //         ) {
  //           const payoutBody = bodyA.label.startsWith("payout-")
  //             ? bodyA
  //             : bodyB;
  //           const ballBody = payoutBody === bodyA ? bodyB : bodyA;

  //           const [payoutIndex] = payoutBody.label.split("-").slice(1);
  //           const currentBall = balls.find((ball) => ball.body === ballBody);

  //           if (
  //             payouts[Number(payoutIndex)] &&
  //             currentBall &&
  //             payouts[Number(payoutIndex)] === currentBall.multiplier
  //           ) {
  //             // Remove the ball and its pullers from the world
  //             Matter.World.remove(engine.world, ballBody);
  //             Matter.World.remove(engine.world, currentBall.pullers);

  //             // Payout collection effect
  //             let payoutScale = 1;
  //             let payoutY = payoutBody.position.y;
  //             const scaleDownRate = 0.1; // Faster scale down
  //             const moveDownRate = 2; // Faster move down
  //             const minScale = 0.7; // Limit the scale down

  //             const collectionInterval = setInterval(() => {
  //               if (payoutScale > minScale) {
  //                 payoutScale -= scaleDownRate;
  //                 payoutY += moveDownRate;

  //                 // Move and scale the payout down
  //                 Matter.Body.scale(payoutBody, payoutScale, payoutScale);
  //                 Matter.Body.setPosition(payoutBody, {
  //                   x: payoutBody.position.x,
  //                   y: payoutY,
  //                 });
  //               } else {
  //                 clearInterval(collectionInterval);

  //                 // Return the payout to its original size and position after effect
  //                 setTimeout(() => {
  //                   Matter.Body.scale(
  //                     payoutBody,
  //                     1 / payoutScale,
  //                     1 / payoutScale
  //                   ); // Reset scale
  //                   Matter.Body.setPosition(payoutBody, {
  //                     x: payoutBody.position.x,
  //                     y: payoutY - (payoutY - payoutBody.position.y), // Return to original y position
  //                   });
  //                 }, 300);
  //               }
  //             }, 30); // Faster collection animation

  //             // Set the payout body color to indicate collection
  //             payoutBody.render.fillStyle = "#F6C358";
  //             setBalls(balls.filter((ball) => ball.id !== currentBall.id));

  //             // Restore original payout color after 1 second
  //             setTimeout(() => {
  //               payoutBody.render.fillStyle = plinkoPayoutToColor(
  //                 currentBall.multiplier,
  //                 0
  //               );
  //             }, 1000);
  //           }
  //         }
  //       });
  //     });
  //   }
  // }, [engine, balls, payouts]);

  return (
    <div className="scoped-class-pages-games-plinko-screen">
      <div ref={sceneRef}></div>

      <Bets placeBet={placeBet} />
    </div>
  );
};

export { Screen };
