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
            ),
            xScale: 1,
            yScale: 1,
          },
        },
      });
    });

    // const tooltipBodies = payouts.map((multiplier, index) => {
    //   const x = index * pegSpacing + pegSpacing;
    //   const y = rows * pegSpacing + pegSpacing - 50;

    //   return Bodies.rectangle(x, y, pegSpacing - 5, 40, {
    //     isStatic: true,
    //     label: `tooltip-${index}`,
    //     render: {
    //       sprite: {
    //         texture: createPayoutTexture(
    //           `${multiplier.toFixed(2)}x`,
    //           pegSpacing - 5,
    //           40,
    //           plinkoPayoutToColor(multiplier, 1),
    //           plinkoPayoutToColor(multiplier, 0),
    //           fontFamily,
    //         ),
    //         xScale: 1,
    //         yScale: 1,
    //       },
    //       visible: false,
    //     },
    //   });
    // });

    // const showTooltip = (index: number) => {
    //   const tooltip = tooltipBodies[index];
    //   if (tooltip) {
    //     console.log("showing", index);
    //     tooltip.render.visible = true;
    //   }
    // };

    // const hideTooltip = (index: number) => {
    //   const tooltip = tooltipBodies[index];
    //   if (tooltip) {
    //     tooltip.render.visible = false;
    //   }
    // };

    if (canvas) {
      const ratio = maxWidth < 1200 ? 1.1 : 3.2;
      canvas.style.maxWidth = `${maxWidth / ratio}px`;
      canvas.style.scale = `${scaleFactorWidth}`;
      canvas.style.transformOrigin = "left top";

      // const rect = canvas.getBoundingClientRect();

      // canvas.addEventListener("mousemove", (event) => {
      //   const x = event.clientX - rect.left;
      //   const y = event.clientY - rect.top;

      //   payoutBodies.forEach((payout, index) => {
      //     if (
      //       x > payout.position.x &&
      //       x < payout.bounds.max.x &&
      //       y > payout.bounds.min.y &&
      //       y < payout.bounds.max.y
      //     ) {
      //       showTooltip(index);
      //     }
      //   });
      // });

      // canvas.addEventListener("mouseleave", () => {
      //   tooltipBodies.forEach((_, index) => hideTooltip(index));
      // });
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
              <div className="items-en absolute right-0 top-0 flex-col p-3">
                {userHistory &&
                  userHistory
                    .slice(0, isMobile ? 4 : userHistory.length)
                    .map((round, index) => {
                      const texture = createPayoutTexture(
                        round.multiplier
                          ? `${round.multiplier.toFixed(2)}x`
                          : "",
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
                  "absolute -right-3 top-2/3 flex size-8 cursor-pointer items-center justify-center rounded-md border-gray-b bg-gray-secondary text-white transition-all duration-500 max-[1200px]:hidden",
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
              "relative flex h-full overflow-hidden rounded-xl bg-dark-secondary transition-all duration-500 max-[1200px]:hidden",
              tabsState.plinkoHistory
                ? "w-1/3 border border-gray-b p-2"
                : "w-0 border-transparent",
              isSiteLoading && "animate-pulse !bg-skeleton-gray",
            )}
          >
            {!isSiteLoading && <History />}
          </div>
        )}
      </div>
      <Bets placeBet={placeBet} />
    </div>
  );
};

export { Screen };
