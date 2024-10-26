import * as Matter from "matter-js";
import { lightUpPeg } from "@/app/plinko/utils/lightUpPeg";
import { movePayoutDown } from "@/app/plinko/utils/movePayoutDown";
import { IBetResponse, IRoundResponse } from "@/features/plinko/types";
import { Sounds } from "@/contexts/AppContext/constants";
import { claimPayout } from "@/features/plinko/domain";

const generateRandomColorWithOpacity = () => {
  const hue = Math.floor(Math.random() * 360);
  const saturation = Math.floor(Math.random() * 50) + 50;
  const lightness = Math.floor(Math.random() * 30) + 40;

  const color = `hsla(${hue}, ${saturation}%, ${lightness}%, 0.5)`;

  return color;
};

const runBallAnimation = async (
  isBallMine: boolean,
  rows: number,
  pegSpacing: number,
  ballRadius: number,
  pegRadius: number,
  gravity: number,
  horizontalFriction: number,
  verticalFriction: number,
  engine: Matter.Engine,
  playSound: (sound: keyof typeof Sounds) => void,
  updateUserHistory: (multiplier: number) => void,
  updateHistory: (round: IRoundResponse) => void,
  bet?: IBetResponse,
  socialBallRound?: IRoundResponse
) => {
  const allBodies = Matter.Composite.allBodies(engine.world);
  const ballBodies = allBodies.filter((body) => body.label === "ball");

  if (socialBallRound && ballBodies.length > 9) {
    return;
  }

  const ballBody = Matter.Bodies.circle(
    ((rows + 2) * pegSpacing) / 2,
    -pegSpacing / 2,
    ballRadius,
    {
      label: "ball",
      render: {
        fillStyle: isBallMine ? "#F6C358" : generateRandomColorWithOpacity(),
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
  const stuckInPegCounter = new Map();

  let animationFrameId: number;
  const stuckThreshold = 30;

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

  dropBall(
    isBallMine
      ? (bet?.ticket.position as number)
      : (socialBallRound?.position as number),
    -pegSpacing
  );

  const updateBall = async (): Promise<boolean> => {
    vy += gravity;

    const nextX = ballBody.position.x + vx;
    const nextY = ballBody.position.y + vy;

    pegs.forEach((peg) => {
      const dist = Math.hypot(nextX - peg.position.x, nextY - peg.position.y);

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
          return true; // Exit animation
        }
      } else {
        stuckInPegCounter.set(peg.id, 0);
      }
    });

    for (const payout of payouts) {
      const payoutWidth = payout.bounds.max.x - payout.bounds.min.x;
      const payoutHeight = payout.bounds.max.y - payout.bounds.min.y;
      if (
        nextX > payout.position.x - payoutWidth / 2 &&
        nextX < payout.position.x + payoutWidth / 2 &&
        nextY + ballRadius > payout.position.y - payoutHeight / 2
      ) {
        movePayoutDown(payout, rows * pegSpacing + pegSpacing);

        if (isBallMine) {
          playSound("PLINKO_PAYOUT");

          updateUserHistory(bet?.ticket.multiplier as number);

          try {
            await claimPayout(
              bet?.ticket.serverSeed ?? "",
              bet?.ticket.clientSeed ?? ""
            );
          } catch (e) {
            console.log(e);
          }
        } else {
          updateHistory(socialBallRound!);
        }

        Matter.World.remove(engine.world, ballBody);

        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
        }

        return true;
      }
    }

    Matter.Body.setPosition(ballBody, { x: nextX, y: nextY });

    return false;
  };

  const updateLoop = async () => {
    const shouldExit = await updateBall();

    if (!shouldExit) {
      animationFrameId = requestAnimationFrame(updateLoop);
    }
  };

  updateLoop();

  return () => {
    Matter.World.remove(engine.world, ballBody);

    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
    }
  };
};

export { runBallAnimation };
