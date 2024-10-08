import React, { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";
import { EPlinkoMode } from "@/features/plinko/constants";
import "@/app/plinko/components/Game/Screen/Screen.scss";
import { Ball, Position } from "@/app/plinko/components/types/Ball";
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

const Screen = () => {
  const { placeBet, bet, rows, mode } = usePlinkoContext();
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const [balls, setBalls] = useState<Ball[]>([]);
  const [engine, setEngine] = useState<Matter.Engine>();
  const [payouts, setPayouts] = useState<number[]>([]);
  const [ratio, setRatio] = useState(1.5);
  const [pegSpacing, setPegSpacing] = useState(0);
  const [pegRadius, setPegRadius] = useState(0);
  const [ballRadius, setBallRadius] = useState(0);

  const renderRef = useRef<Matter.Render | null>(null);

  useEffect(() => {
    const width = window.innerWidth;
    const height = window.innerHeight;

    console.log(width);
    console.log(height);
    const updateCanvasSize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      console.log(width);
      console.log(height);

      setRatio(1.5);
    };

    window.addEventListener("resize", updateCanvasSize);

    return () => window.removeEventListener("resize", updateCanvasSize);
  }, []);

  useEffect(() => {
    setPegSpacing(ratio * 40);
    setPegRadius(ratio * 5);
    setBallRadius(ratio * 9);
  }, [ratio]);

  useEffect(() => {
    const Engine = Matter.Engine;
    const Render = Matter.Render;
    const World = Matter.World;
    const Bodies = Matter.Bodies;
    const Runner = Matter.Runner;

    const engine = Engine.create();

    const canvasWidth = (rows + 2) * pegSpacing;
    const canvasHeight = rows * pegSpacing + pegSpacing;

    const render = Render.create({
      element: sceneRef.current!,
      engine: engine,
      options: {
        width: canvasWidth,
        height: canvasHeight,
        wireframes: false,
        background: "transparent",
        hasBounds: true,
      },
    });

    renderRef.current = render;

    const pegs = [];
    const marginX = (render.options.width! - canvasWidth) / 2;
    const marginY = 50;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col <= row + 2; col++) {
        const offsetX = (rows - row) * (pegSpacing / 2);
        pegs.push(
          Bodies.circle(
            col * pegSpacing + offsetX + marginX,
            row * pegSpacing + marginY,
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
        index * pegSpacing + pegSpacing + marginX,
        rows * pegSpacing + marginY,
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

    const runner = Runner.create();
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
  }, [rows, payouts, pegRadius, pegSpacing, ratio]);

  useEffect(() => {
    setBalls([]);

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
          render: { fillStyle: "#F6C358" },
          isStatic: false,
          friction: 0.6,
          frictionAir: 0.03,
          restitution: 0.4,
          collisionFilter: {
            group: -2,
          },
        }
      );

      const payoutIndex = bet.ticket.path.reduce(
        (total, current) => (total += current === "R" ? 1 : 0),
        0
      );

      const payoutTarget = Matter.Composite.allBodies(engine.world).filter(
        (body) => body.label.startsWith("payout")
      )[payoutIndex];

      const anchor = Matter.Bodies.circle(
        payoutTarget.position.x,
        payoutTarget.position.y - pegSpacing / 2,
        3,
        {
          isStatic: true,
          isSensor: true,
          render: {
            fillStyle: "transparent",
          },
        }
      );

      Matter.World.add(engine.world, [anchor, ballBody]);

      const newBall: Ball = {
        body: ballBody,
        path: bet.ticket.path,
        index: 0,
        lastRowHit: -1,
        multiplier: bet.ticket.multiplier,
        anchor,
        id: Math.random(),
      };

      setBalls((prevBalls) => [...prevBalls, newBall]);
    }
  }, [bet, rows, engine, ballRadius, pegSpacing]);

  useEffect(() => {
    if (engine) {
      const applyForcesToBalls = () => {
        balls.forEach((ball) => {
          const ballBody = ball.body;
          const anchor = ball.anchor;

          const deltaX = anchor.position.x - ballBody.position.x;
          const deltaY = anchor.position.y - ballBody.position.y;

          const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

          if (distance > pegSpacing / 3) {
            let forceMagnitude = 0.0005;

            if (distance < (rows * pegSpacing) / 2) {
              forceMagnitude += 0.0003;
            }

            const force = {
              x: (deltaX / distance) * forceMagnitude,
              y: (deltaY / distance) * forceMagnitude,
            };

            Matter.Body.applyForce(ballBody, ballBody.position, force);
            Matter.Body.applyForce(
              anchor,
              anchor.position,
              Matter.Vector.neg(force)
            );
          } else {
          }
        });
      };

      Matter.Events.on(engine, "beforeUpdate", applyForcesToBalls);

      return () => {
        Matter.Events.off(engine, "beforeUpdate", applyForcesToBalls);
      };
    }
  }, [engine, balls, pegSpacing, rows]);

  useEffect(() => {
    if (engine) {
      const animatingPegs = new Set();

      Matter.Events.on(engine, "collisionStart", (event) => {
        const pairs = event.pairs;

        pairs.forEach((pair) => {
          const { bodyA, bodyB, collision } = pair;

          if (
            bodyA.label.startsWith("peg-") ||
            bodyB.label.startsWith("peg-")
          ) {
            const pegBody = bodyA.label.startsWith("peg-") ? bodyA : bodyB;

            if (animatingPegs.has(pegBody.id)) return;
            animatingPegs.add(pegBody.id);

            const maxParticles = 5;
            const collisionPoint = collision.supports[0];

            for (let i = 0; i < maxParticles; i++) {
              const particle = Matter.Bodies.circle(
                collisionPoint.x,
                collisionPoint.y,
                2,
                {
                  isStatic: false,
                  frictionAir: 0.05,
                  render: {
                    fillStyle: "#F6C358",
                  },
                  collisionFilter: {
                    group: -1,
                    category: 0x0004,
                    mask: 0x0001,
                  },
                }
              );

              Matter.Body.setVelocity(particle, {
                x: (Math.random() - 0.5) * 4,
                y: (Math.random() - 0.5) * 4,
              });

              Matter.World.add(engine.world, particle);

              setTimeout(() => {
                Matter.World.remove(engine.world, particle);
              }, 500);
            }
          }

          if (
            bodyA.label.startsWith("payout-") ||
            bodyB.label.startsWith("payout-")
          ) {
            const payoutBody = bodyA.label.startsWith("payout-")
              ? bodyA
              : bodyB;
            const ballBody = payoutBody === bodyA ? bodyB : bodyA;

            const [payoutIndex] = payoutBody.label.split("-").slice(1);

            const currentBall = balls.find((ball) => ball.body === ballBody);

            if (
              payouts[Number(payoutIndex)] &&
              currentBall &&
              payouts[Number(payoutIndex)] === currentBall.multiplier
            ) {
              Matter.World.remove(engine.world, ballBody);

              payoutBody.render.fillStyle = "#F6C358";

              setBalls(balls.filter((ball) => ball.id !== currentBall.id));

              setTimeout(() => {
                payoutBody.render.fillStyle = plinkoPayoutToColor(
                  currentBall.multiplier,
                  0
                );
              }, 1000);
            }
          }
        });
      });
    }
  }, [engine, balls, payouts]);

  return (
    <div className="scoped-class-pages-games-plinko-screen">
      <div className="plinko-screen-container" ref={sceneRef}></div>

      <Bets placeBet={placeBet} />
    </div>
  );
};

export { Screen };
