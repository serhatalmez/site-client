"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import GIF from "@/app/crash/components/Screen/GIF";
import { ICrashRound } from "@/contexts/CrashContext/types";
import { ICrashRoundResponse, ICrashBet } from "@/features/crash/types";
import { useCrashContext } from "@/contexts/CrashContext/CrashContext";
import { useAppContext } from "@/contexts/AppContext/AppContext";
import { commafy } from "@/utils/commafy";
import * as NextImage from "next/image";
import { CrashCanvas } from "@/app/crash/components/Screen/Canvas";

import "@/app/crash/components/Screen/Screen.scss";

interface GameData {
  x: number;
  y: number;
  betsCashedOut: ICrashBet[];
}

const CrashGameScreen = () => {
  const { round, startingAt } = useCrashContext();
  const { me, playSound } = useAppContext();

  const [timeLeft, setTimeLeft] = useState<string>("10.00");
  const [screenSizes, setScreenSizes] = useState({ width: 0, height: 0 });
  const [gameData, setGameData] = useState<GameData>({
    x: 0,
    y: 0,
    betsCashedOut: [],
  });
  const [animation, setAnimation] = useState({
    lastAnimationFrame: Date.now(),
    rocketSprite: { loading: true },
  });
  const [destroyed, setDestroyed] = useState(false);

  const crashScreenRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<{
    renderCanvas: () => void;
  }>(null);

  useEffect(() => {
    init();
    return () => {
      window.removeEventListener("resize", getScreenSizes);
      setDestroyed(true);
    };
  }, [round.id]);

  useEffect(() => {
    if (round.state === "CRASHED") {
      playSound("CRASH_EXPLOSION");
    }
  }, [round.state, playSound]);

  useEffect(() => {
    const updateTimer = () => {
      const currentTime = Date.now();

      let diff = startingAt - currentTime;
      if (diff < 0) diff = 0;

      setTimeLeft((diff / 1000).toFixed(2));
      if (diff <= 0) {
        setTimeLeft("0.00");
      }

      requestAnimationFrame(updateTimer);
    };

    updateTimer();
  }, [startingAt]);

  useEffect(() => {
    // Update gameData when round.currentMultiplier changes
    setGameData((prevData) => ({
      ...prevData,
      x: round.currentMultiplier,
      y: growthFunc(round.currentMultiplier),
    }));
  }, [round.currentMultiplier]);

  const init = () => {
    window.addEventListener("resize", getScreenSizes);
    getScreenSizes();
    loadGif();
    startIfRolling();
  };

  const startIfRolling = () => {
    if (round.state !== "ROLLING") return;
    const elapsed = Date.now() - startingAt;
    startRolling(round.id, elapsed);
  };

  const getScreenSizes = () => {
    if (crashScreenRef.current) {
      const rect = crashScreenRef.current!.getBoundingClientRect();
      setScreenSizes({
        width: Math.floor(rect.width),
        height: Math.floor(rect.height),
      });
    }
  };

  const loadGif = () => {
    const rocketSprite = GIF(); // Assuming GIF is a utility function/class
    rocketSprite.load("/assets/img/games/crash/rocket-csgold.gif");
    setAnimation((prev) => ({ ...prev, rocketSprite }));
  };

  const setGameVariables = (x: number) => {
    setGameData((prevData) => ({
      ...prevData,
      x,
      y: growthFunc(x),
    }));
  };

  const initCashedOutBets = (elapsed: number) => {
    if (!elapsed) {
      setGameData((prevData) => ({ ...prevData, betsCashedOut: [] }));
      return;
    }
    Object.keys(round.bets).forEach((userId) => {
      const bet = round.bets[userId];
      if (bet.cashedOutAt) pushCashedOut(bet);
    });
  };

  const startRolling = (roundId: number, elapsed: number) => {
    getScreenSizes();
    initCashedOutBets(elapsed);
    setGameVariables(elapsed || 0);

    setAnimation((prev) => ({ ...prev, lastAnimationFrame: Date.now() + 100 }));

    if (canvasRef && canvasRef.current) {
      canvasRef.current.renderCanvas();
    }

    renderer(roundId);
  };

  const pushCashedOut = (bet: ICrashBet) => {
    setGameData((prev) => ({
      ...prev,
      betsCashedOut: [...prev.betsCashedOut, bet],
    }));
  };

  const renderer = (roundId: number) => {
    getScreenSizes();
    const elapsed = Date.now() - animation.lastAnimationFrame;
    setAnimation((prev) => ({ ...prev, lastAnimationFrame: Date.now() }));

    if (round.state !== "CRASHED") {
      setGameVariables(round.currentMultiplier);
    }

    if (round.id !== roundId || destroyed) return;

    try {
      if (canvasRef.current) {
        canvasRef.current.renderCanvas();
      }
    } catch (error) {
      console.error("Error rendering canvas:", error);
    }

    requestAnimationFrame(() => renderer(roundId));
  };

  const renderCanvas = () => {
    setAnimation((prev) => ({ ...prev, lastAnimationFrame: Date.now() }));
    renderer(round.id);
  };

  const growthFunc = (x: number) => {
    return Math.pow(Math.E, 0.00006 * x);
  };

  const multiplierWidth = () => {
    let width = 315;
    if (gameData.y < 10) width = 315;
    else if (gameData.y < 100) width = 400;
    else if (gameData.y < 1000) width = 480;
    else if (gameData.y < 10000) width = 560;
    else width = 640;
    return `${width}px`;
  };

  const userHasBet = () => {
    if (!me) {
      return false;
    }

    return round.bets[me.id];
  };

  const getUserBet = (): ICrashBet | undefined => {
    return me ? round.bets[me.id] : undefined;
  };

  return (
    <div
      className="scoped-class-pages-games-crash-game-screen"
      id="crashScreen"
      ref={crashScreenRef}
    >
      <div className="bg"></div>

      {round.state && (
        <CrashCanvas
          ref={canvasRef}
          width={screenSizes.width}
          height={screenSizes.height}
        />
      )}

      <div
        className={`phase-preparation ${
          round.state !== "PREPARATION" ? "invisible" : ""
        }`}
      >
        <NextImage.default
          width={338}
          height={198}
          className={
            round.state === "PREPARATION" ? "preparation-animation-image" : ""
          }
          src="/assets/img/games/crash/rocket-csgold.gif"
          alt="Rocket"
        />
        <span className="title">
          <span className="gradient-primary ffont">STARTING IN</span>
          <span className="ffont">{timeLeft}s</span>
        </span>
      </div>

      <div
        className="phase-rolling"
        style={{
          display:
            round.state === "ROLLING" || round.state === "CRASHED"
              ? "flex"
              : "none",
        }}
      >
        <span
          onClick={renderCanvas}
          className={`multiplier ${
            round.state === "CRASHED" ? "red-bet" : ""
          } ${getUserBet()?.cashedOutAt ? "cashed-out" : ""}`}
        >
          x{round.currentMultiplier.toFixed(2)}
        </span>

        <span
          className="indicator primary-bet"
          style={{
            display:
              round.state === "ROLLING" && userHasBet() ? "flex" : "none",
          }}
        >
          PLAYING
          <NextImage.default
            width={30}
            height={30}
            src="/assets/img/app/chips.svg"
            alt="Chips"
          />
          <div className="amount-wrap">
            <div
              className={`amount ${
                getUserBet()?.cashedOutAt
                  ? "gradient-green cashed-out"
                  : round.state === "CRASHED" && !getUserBet()?.cashedOutAt
                  ? "gradient-red"
                  : "gradient-primary"
              } ${
                getUserBet()?.cashedOutAt || round.state === "CRASHED"
                  ? "scale-down-anim"
                  : ""
              }`}
            >
              {commafy(
                Math.floor(
                  (getUserBet()?.amount ?? 0) *
                    (getUserBet()?.cashedOutAt || round.currentMultiplier)
                )
              )}
            </div>
          </div>
        </span>

        <span
          className="indicator"
          style={{ display: round.state === "CRASHED" ? "block" : "none" }}
        >
          Round Over
        </span>
      </div>

      <div
        className="signal-cashout"
        style={{
          display: userHasBet() && getUserBet()?.cashedOutAt ? "block" : "none",
        }}
      ></div>
      <div
        className="signal-crash"
        style={{ display: round.state === "CRASHED" ? "block" : "none" }}
      ></div>
    </div>
  );
};

export type { GameData };
export { CrashGameScreen };
