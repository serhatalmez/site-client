import Matter from "matter-js";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Bets } from "@/app/plinko/components/bets";
import { createPayoutTexture } from "@/app/plinko/utils/create-payout-texture";
import { plinkoPayoutToColor } from "@/app/plinko/utils/plinko-payout-to-color";
import { runBallAnimation } from "@/app/plinko/utils/run-ball-animation";
import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Icons } from "@/constants/icons";
import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { multipliers } from "@/features/plinko/constants";
import type { IBetResponse } from "@/features/plinko/types";
import { useModal } from "@/hooks/useModal";
import { settings } from "@/utils/settings";

const ratio = 1.5;

const pegSpacing = ratio * 40;
const pegRadius = ratio * 5;
const ballRadius = ratio * 9;

const gravity = 0.2;
const horizontalFriction = 0.6;
const verticalFriction = 0.8;

const maxRows = 16;

const Screen = () => {
  const plinkoInfoModal = useModal(EModalType.INFO_MODAL);
  const { playSound, fontFamily } = useAppStore(
    useShallow((state) => ({
      fontFamily: state.fontFamily,
      playSound: state.playSound,
    })),
  );

  const {
    placeBet,
    bet,
    rows,
    mode,
    updateUserHistory,
    updateHistory,
    socialBallRound,
    socialBalls,
  } = usePlinkoContext();

  const sceneRef = useRef<HTMLDivElement | null>(null);
  const parentRef = useRef<HTMLDivElement | null>(null);
  const [engine] = useState<Matter.Engine>(Matter.Engine.create());
  const [payouts, setPayouts] = useState<number[]>([]);
  const [maxWidth, setMaxWidth] = useState(0);
  const renderRef = useRef<Matter.Render | null>(null);
  const previousBetRef = useRef<IBetResponse | null>(null);

  useEffect(() => {
    const width = window.innerWidth;

    setMaxWidth(width ?? 650);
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

    if (parentRef.current) {
      parentRef.current.style.height = `${maxCanvasHeight}px`;
    }

    const canvas = document.querySelector("canvas");

    const actualCanvasWidth = (rows + 2) * pegSpacing;

    const scaleFactorWidth = maxCanvasWidth / actualCanvasWidth;

    Matter.Render.lookAt(render, {
      min: { x: 0, y: 0 },
      max: { x: maxCanvasWidth, y: maxCanvasHeight },
    });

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

    const tryCanvas = setInterval(() => {
      const canvas = document.querySelector("canvas");

      if (canvas) {
        const ratio = maxWidth < 1200 ? 1.1 : 3.2;
        canvas.style.maxWidth = `${maxWidth / ratio}px`;
        canvas.style.scale = `${scaleFactorWidth}`;
        canvas.style.transformOrigin = "left top";
        clearInterval(tryCanvas);
      }
    }, 100);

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

    World.add(engine.world, [...pegs, ...payoutBodies]);
    // World.add(engine.world, [...pegs, ...payoutBodies, ...tooltipBodies]);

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
        bet,
      );

      previousBetRef.current = bet;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bet, rows, engine]);

  useEffect(() => {
    if (socialBallRound && socialBalls) {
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
  }, [socialBallRound, socialBalls]);

  return (
    <div className="relative flex w-full flex-col-reverse justify-center gap-3 lg:flex-row">
      <Bets placeBet={placeBet} />

      <div className="relative flex size-full flex-col items-center  justify-center gap-4 rounded bg-dark-secondary py-4 shadow-dark-secondary-box">
        {settings.eventMode === "xmas" && (
          <>
            <div className="absolute -top-3 left-0 flex w-full items-center justify-between">
              <Image
                src="https://cdn.csgold.bet/assets/v2/xmas/snow_left_md.webp"
                alt="snow"
                width={70}
                height={50}
                className="pointer-events-none z-50"
              />
              <Image
                src="https://cdn.csgold.bet/assets/v2/xmas/snow_right_md.webp"
                alt="snow"
                width={70}
                height={50}
                className="pointer-events-none z-50"
              />
            </div>
            <div className="absolute -bottom-1 right-0 flex w-full items-center justify-end">
              <Image
                src="https://cdn.csgold.bet/assets/v2/xmas/snow_man_plinko.webp"
                alt="snow"
                width={70}
                height={50}
                className="pointer-events-none z-50"
              />
            </div>
          </>
        )}
        <div className="absolute left-4 top-4 flex w-full items-center gap-1.5">
          <div className="relative">
            <VolumeSlider
              buttonSize="size-10"
              className="relative left-0 top-0"
            />
          </div>
          <Button
            variant="secondary"
            size="icon"
            onClick={() => plinkoInfoModal.openModal({ type: "PLINKO" })}
          >
            <Icons.Info />
          </Button>
        </div>

        <div ref={sceneRef} />
      </div>
    </div>
  );
};

export { Screen };
