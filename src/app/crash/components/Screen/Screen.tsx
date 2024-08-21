"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import GIF from "@/app/crash/components/Screen/GIF";
import { ICrashRound } from "@/contexts/CrashContext/types";
import { ICrashRoundResponse, ICrashBet } from "@/features/crash/types";
import { useCrashContext } from "@/contexts/CrashContext/CrashContext";
import { useAppContext } from "@/contexts/AppContext/AppContext";
import * as NextImage from "next/image";
import "@/app/crash/components/Screen/Screen.scss";
import CrashCanvas from "@/app/crash/components/Screen/Canvas";

interface GameData {
  x: number;
  y: number;
  betsCashedOut: ICrashBet[];
}

const CrashGameScreen = () => {
  const { round, startingAt } = useCrashContext();
  const { me } = useAppContext();

  const [timeleft, setTimeleft] = useState<string>("10.00");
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

  const crashScreenRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<any>(null); // Adjust the type according to the ScreenCanvas ref

  useEffect(() => {
    init();
    return () => {
      window.removeEventListener("resize", getScreenSizes);
      setDestroyed(true);
    };
  }, []);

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
      const rect = crashScreenRef.current.getBoundingClientRect();
      setScreenSizes({
        width: Math.floor(rect.width),
        height: Math.floor(rect.height),
      });
    }
  };

  const loadGif = () => {
    const rocketSprite = GIF(); // Assuming GIF is a utility function/class
    rocketSprite.load("/assets/img/games/crash/rocket.gif");
    setAnimation((prev) => ({ ...prev, rocketSprite }));
  };

  const updateTimer = (roundId: number) => {
    const nowUTC = new Date().getTime();
    const endsAt = startingAt + 15000;
    let diff = endsAt - nowUTC;
    if (diff < 0) diff = 0;
    setTimeleft((diff / 1000).toFixed(2));

    if (round.id !== roundId || round.state !== "PREPARATION" || destroyed) {
      setTimeleft("0.00");
      return;
    }

    requestAnimationFrame(() => updateTimer(roundId));
  };

  const setGameVariables = (x: number, fromPacket?: boolean) => {
    if (fromPacket) {
      const delay = Math.abs(gameData.x - x);
      if (delay < 750) return;
      setAnimation((prev) => ({ ...prev, lastAnimationFrame: Date.now() }));
    }
    setGameData({
      ...gameData,
      x,
      y: growthFunc(x),
    });
  };

  const initCashedOutBets = (elapsed: number) => {
    if (!elapsed) {
      setGameData({ ...gameData, betsCashedOut: [] });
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
    if (canvasRef.current) {
      canvasRef.current.resetExplosion();
    }
    renderer(roundId);
  };

  const pushCashedOut = (bet: any) => {
    const userImage = new Image();
    userImage.src = bet.user.avatar;
    if (canvasRef.current) {
      canvasRef.current.userAvatars[bet.me.id] = userImage;
    }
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
      setGameVariables(gameData.x + elapsed);
    }

    if (round.id !== roundId || destroyed) return;

    try {
      if (canvasRef.current) {
        canvasRef.current.render();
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

  const commafy = (num: number) => {
    return num.toLocaleString();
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

      <CrashCanvas
        gameData={gameData}
        rocketSprite={animation.rocketSprite}
        width={screenSizes.width}
        height={screenSizes.height}
        round={round}
        ref={canvasRef}
      />

      <div
        className={`'phasePreparation' ${
          round.state !== "PREPARATION" ? "invisible" : ""
        }`}
      >
        <NextImage.default
          width={30}
          height={30}
          className={
            round.state === "PREPARATION" ? "preparation-animation-image" : ""
          }
          src="/assets/img/games/crash/_rocket.png"
          alt="Rocket"
        />
        <span className="title">
          <span className="gradient-primary ffont">STARTING IN</span>
          <span className="ffont">{timeleft}s</span>
        </span>
      </div>

      <div
        className="phaseRolling"
        style={{
          display:
            round.state === "ROLLING" || round.state === "CRASHED"
              ? "flex"
              : "none",
        }}
      >
        <span
          onClick={renderCanvas}
          className={`multiplier ${round.state === "CRASHED" ? "red-bet" : ""}`}
        >
          x
          {(round.state !== "CRASHED"
            ? gameData.y
            : round.currentMultiplier
          ).toFixed(2)}
        </span>

        <span
          className="indicator primary-bet"
          style={{
            display:
              round.state === "ROLLING" &&
              userHasBet() &&
              getUserBet()?.cashedOutAt
                ? "flex"
                : "none",
          }}
        >
          PLAYING
          <NextImage.default
            width={30}
            height={30}
            src="/assets/img/app/chips.svg"
            alt="Chips"
          />
          <div className="amountWrap">
            <div
              className={`amount gradientPrimary ${
                getUserBet()?.cashedOutAt
                  ? "gradient-green"
                  : round.state === "CRASHED" && !getUserBet()?.cashedOutAt
                  ? "gradient-red"
                  : ""
              } ${
                getUserBet()?.cashedOutAt || round.state === "CRASHED"
                  ? "scale-down-anim"
                  : ""
              }`}
            >
              {commafy(
                Math.floor(
                  (getUserBet()?.amount ?? 0) *
                    (getUserBet()?.cashedOutAt || round.state === "CRASHED"
                      ? gameData.y
                      : gameData.y)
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
export default CrashGameScreen;
