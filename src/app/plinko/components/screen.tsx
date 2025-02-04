import Matter from "matter-js";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Bets } from "@/app/plinko/components/bets";
import { createPayoutTexture } from "@/app/plinko/utils/create-payout-texture";
import { plinkoPayoutToColor } from "@/app/plinko/utils/plinko-payout-to-color";
import { runBallAnimation } from "@/app/plinko/utils/run-ball-animation";
import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { multipliers } from "@/features/plinko/constants";
import { usePlinkoStore } from "@/features/plinko/store";
import type { IBetResponse } from "@/features/plinko/types";
import { useModal } from "@/hooks/useModal";
import { settings } from "@/utils/settings";

import { History } from "./history";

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
  const { playSound, fontFamily, isSiteLoading, tabsState, setTabsState } =
    useAppStore(
      useShallow((state) => ({
        fontFamily: state.fontFamily,
        playSound: state.playSound,
        isSiteLoading: state.isSiteLoading,
        tabsState: state.tabsState,
        setTabsState: state.setTabsState,
      })),
    );

  // const {
  //   placeBet,
  //   bet,
  //   rows,
  //   mode,
  //   userHistory,
  //   updateUserHistory,
  //   updateHistory,
  //   socialBallRound,
  //   socialBalls,
  // } = usePlinkoContext();

  const {
    placeBet,
    bet,
    rows,
    mode,
    userHistory,
    updateUserHistory,
    updateHistory,
    socialBallRound,
    socialBalls,
  } = usePlinkoStore();

  const sceneRef = useRef<HTMLDivElement | null>(null);
  const [engine] = useState<Matter.Engine>(Matter.Engine.create());
  const [payouts, setPayouts] = useState<number[]>([]);
  const [maxWidth, setMaxWidth] = useState(0);
  const renderRef = useRef<Matter.Render | null>(null);
  const previousBetRef = useRef<IBetResponse | null>(null);
  const { isMobile } = useAppStore(
    useShallow((state) => ({ isMobile: state.isMobile })),
  );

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
              8,
            ),
            xScale: 1,
            yScale: 1,
          },
        },
      });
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
    <div className="relative flex w-full flex-col items-center justify-center gap-8 rounded-xl">
      <div className="flex size-full w-full items-center justify-start gap-4">
        <div
          className={twMerge(
            "relative flex h-full w-full flex-col items-center justify-center gap-4 rounded-xl border border-gray-secondary bg-dark-secondary transition-all duration-500",
            isSiteLoading && "animate-pulse !bg-skeleton-gray",
            tabsState.plinkoHistory && !isMobile && "w-2/3",
          )}
        >
          {!isSiteLoading && (
            <>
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
              <div className="absolute left-4 top-4 flex items-center gap-1.5">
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

              <div
                className={twMerge(
                  "absolute -right-3 top-1/2 flex size-8 cursor-pointer items-center justify-center rounded-md border-gray-b bg-gray-secondary text-white transition-all duration-500 max-[1200px]:hidden",
                  tabsState.plinkoHistory ? "-right-3" : "-right-4 rotate-180",
                )}
                onClick={() => {
                  setTabsState("plinkoHistory", !tabsState.plinkoHistory);
                }}
              >
                <Icons.Collapse />
              </div>

              <div ref={sceneRef} />
            </>
          )}
        </div>
        {!isMobile && (
          <div
            className={twMerge(
              "relative flex overflow-hidden rounded-xl bg-dark-secondary transition-all duration-500 max-[1200px]:hidden",
              tabsState.plinkoHistory
                ? "w-1/3 border border-gray-b p-2"
                : "w-0 border-transparent",
              isSiteLoading && "animate-pulse !bg-skeleton-gray",
            )}
          >
            {!isSiteLoading && <History data={userHistory} />}
          </div>
        )}
      </div>
      <Bets placeBet={placeBet} />
    </div>
  );
};

export { Screen };
