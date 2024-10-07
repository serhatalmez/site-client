import React, { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";
import { Bets } from "@/app/plinko/components/Game/Bets";
import { EPlinkoMode } from "@/features/plinko/constants";
import "@/app/plinko/components/Game/Screen/Screen.scss";
import { Ball, Position } from "@/app/plinko/components/types/Ball";
import { plinkoPayoutToColor } from "@/app/plinko/utils/plinkoPayoutToColor";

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

const Screen = () => {
  const { placeBet, bet, rows, mode } = usePlinkoContext();
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const [balls, setBalls] = useState<Ball[]>([]);
  const [engine, setEngine] = useState<Matter.Engine>();
  const [payouts, setPayouts] = useState<number[]>([]);

  const pegSpacing = 40 * ratio;
  const pegRadius = 5 * ratio;
  const ballRadius = 9 * ratio;

  const renderRef = useRef<Matter.Render | null>(null);

  useEffect(() => {
    const Engine = Matter.Engine;
    const Render = Matter.Render;
    const World = Matter.World;
    const Bodies = Matter.Bodies;
    const Runner = Matter.Runner;

    const engine = Engine.create();

    const render = Render.create({
      element: sceneRef.current!,
      engine: engine,
      options: {
        width: (rows + 2) * pegSpacing,
        height: rows * pegSpacing,
        wireframes: false,
      },
    });
    renderRef.current = render;

    const pegs = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col <= row + 2; col++) {
        const offsetX = (rows - row) * (pegSpacing / 2);
        pegs.push(
          Bodies.circle(
            col * pegSpacing + offsetX,
            row * pegSpacing,
            pegRadius,
            {
              isStatic: true,
              density: 1,
              restitution: 1,
              friction: 0,
              label: `peg-${row}-${col}`,
              render: { fillStyle: "#ffffff" },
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
        rows * pegSpacing,
        pegSpacing,
        20,
        {
          isStatic: true,
          label: `payout-${index}`,
          render: { fillStyle: plinkoPayoutToColor(multiplier, 0) },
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
  }, [rows, payouts, pegRadius, pegSpacing]);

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
        payoutTarget.position.y,
        3,
        {
          isStatic: true,
          isSensor: true,
          render: {
            fillStyle: "transparent",
          },
        }
      );

      const applyAttraction = () => {
        const deltaX = anchor.position.x - ballBody.position.x;
        const deltaY = anchor.position.y - ballBody.position.y;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

        if (distance > 0.01) {
          const forceMagnitude = 0.0005;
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
          Matter.Events.off(engine, "beforeUpdate", applyAttraction);
        }
      };

      Matter.Events.on(engine, "beforeUpdate", applyAttraction);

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

      return () => {
        Matter.Events.off(engine, "beforeUpdate", applyAttraction);
      };
    }
  }, [bet, rows, engine, ballRadius, pegSpacing]);

  useEffect(() => {
    if (engine) {
      Matter.Events.on(engine, "collisionStart", (event) => {
        const pairs = event.pairs;

        pairs.forEach((pair) => {
          const { bodyA, bodyB } = pair;

          if (
            bodyA.label.startsWith("payout-") ||
            bodyB.label.startsWith("payout-")
          ) {
            const payoutBody = bodyA.label.startsWith("payout-")
              ? bodyA
              : bodyB;
            const ballBody = payoutBody === bodyA ? bodyB : bodyA;

            const [payoutIndex] = bodyA.label.startsWith("payout-")
              ? bodyA.label.split("-").slice(1)
              : bodyB.label.split("-").slice(1);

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
      <div className="plinko-container">
        <div className="screen" ref={sceneRef}></div>

        <svg className="payout-labels" width="100%" height="150">
          {payouts.map((multiplier, index) => (
            <text
              key={index}
              x={index * pegSpacing + pegSpacing / 2}
              y={rows * pegSpacing + 95}
              textAnchor="middle"
              fontSize="16"
              fill="white"
              fontWeight="bold"
            >
              {multiplier}x
            </text>
          ))}
        </svg>
      </div>

      <div>
        {balls.map((ball) => {
          return <div key={ball.id}>{ball.path.join(" - > ")}</div>;
        })}
      </div>

      <Bets placeBet={placeBet} />
    </div>
  );
};

export { Screen };
