import React, { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";
import { EPlinkoMode } from "@/features/plinko/constants";
import "@/app/plinko/components/Game/Screen/Screen.scss";
import { plinkoPayoutToColor } from "@/app/plinko/utils/plinkoPayoutToColor";
import { Bets } from "@/app/plinko/components/Game/Bets";
// import { saveRound } from "@/features/plinko/domain";
import { useAppContext } from "@/contexts/AppContext";
import { movePayoutDown } from "@/app/plinko/utils/movePayoutDown";
import { lightUpPeg } from "@/app/plinko/utils/lightUpPeg";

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
  const { me, fontFamily, playSound } = useAppContext();
  const { placeBet, bet, rows, mode } = usePlinkoContext();
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const [engine, setEngine] = useState<Matter.Engine>(Matter.Engine.create());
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

      function createPayoutTexture(
        text: string,
        width: number,
        height: number,
        textColor: string,
        backgroundColor: string
      ) {
        const canvas = document.createElement("canvas");

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");

        if (!ctx) {
          return "";
        }

        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, width, height);

        ctx.fillStyle = textColor;
        ctx.font = "bold 20px " + fontFamily;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(text, width / 2, height / 2);

        return canvas.toDataURL();
      }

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
              plinkoPayoutToColor(multiplier, 0)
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
    if (bet?.ticket.position && engine) {
      const runBallAnimation = async () => {
        // function createCircularImageTexture(imageSrc: string, radius: number) {
        //   return new Promise<string>((resolve, reject) => {
        //     const canvas = document.createElement("canvas");

        //     canvas.width = radius * 2;
        //     canvas.height = radius * 2;

        //     const ctx = canvas.getContext("2d");

        //     if (!ctx) {
        //       reject("Canvas context not available");
        //       return;
        //     }

        //     const image = new Image();
        //     image.crossOrigin = "anonymous";
        //     image.src = imageSrc;

        //     image.onload = () => {
        //       const imageSize = 184; // Image size is 184x184
        //       const scaleFactor = (radius * 2) / imageSize; // Scale factor to fit the image into the ball's diameter
        //       const scaledSize = imageSize * scaleFactor; // New scaled image size

        //       // Calculate the offset to center the image
        //       const offsetX = (scaledSize - radius * 2) / 2;
        //       const offsetY = (scaledSize - radius * 2) / 2;

        //       // Center and draw the image with scaling and cropping
        //       ctx.drawImage(
        //         image,
        //         offsetX,
        //         offsetY,
        //         imageSize,
        //         imageSize, // source x, y, width, height (from the image)
        //         0,
        //         0,
        //         radius * 2,
        //         radius * 2 // destination x, y, width, height (on the canvas)
        //       );

        //       ctx.globalCompositeOperation = "destination-in";
        //       ctx.beginPath();
        //       ctx.arc(radius, radius, radius, 0, 2 * Math.PI, true); // Draw the circle
        //       ctx.fill();

        //       resolve(canvas.toDataURL()); // Get the resulting data URL
        //     };

        //     image.onerror = (error) => {
        //       reject(error);
        //     };
        //   });
        // }

        // const texture = await createCircularImageTexture(
        //   me?.avatar ?? "",
        //   ballRadius
        // );

        const ballBody = Matter.Bodies.circle(
          ((rows + 2) * pegSpacing) / 2,
          -pegSpacing / 2,
          ballRadius,
          {
            label: "ball",
            render: {
              fillStyle: "#F6C358",
              // sprite: {
              //   texture,
              //   xScale: 1,
              //   yScale: 1,
              // },
            },
            isStatic: true,
            collisionFilter: {
              group: -2,
            },
          }
        );

        Matter.World.add(engine.world, [ballBody]);

        let vx = 0;
        let vy = 0;
        let ballReachedPayout = false;
        const stuckInPegCounter = new Map();

        let animationFrameId: number;
        const stuckThreshold = 30;

        const pegs = Matter.Composite.allBodies(engine.world).filter((body) =>
          body.label.startsWith("peg")
        );
        const payouts = Matter.Composite.allBodies(engine.world).filter(
          (body) => body.label.startsWith("payout")
        );

        const dropBall = (startX: number, startY: number) => {
          Matter.Body.setPosition(ballBody, { x: startX, y: startY });
          vx = 0;
          vy = 0;
        };

        dropBall(bet.ticket.position, -pegSpacing);

        const updateBall = () => {
          if (ballReachedPayout) {
            return;
          }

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

              const currentCount = stuckInPegCounter.get(peg.id) || 0;
              stuckInPegCounter.set(peg.id, currentCount + 1);

              lightUpPeg(peg, engine, pegRadius);

              if (currentCount >= stuckThreshold) {
                console.log("Ball stuck in peg, abandoning...");
                Matter.World.remove(engine.world, ballBody);
                if (animationFrameId) {
                  cancelAnimationFrame(animationFrameId);
                }
                return;
              }
            } else {
              stuckInPegCounter.set(peg.id, 0);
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

              playSound("PLINKO_PAYOUT");
              movePayoutDown(payout, rows * pegSpacing + pegSpacing);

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
      };

      runBallAnimation();
    }
  }, [bet, rows, engine, me, playSound]);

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
      <div ref={sceneRef}></div>

      <Bets placeBet={placeBet} />
    </div>
  );
};

export { Screen };
