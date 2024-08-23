import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useUpgraderContext } from "@/contexts/UpgraderContext/UpgraderContext";

import "@/app/upgrader/components/Game/Spinner/Spinner.scss";
import { EUpgraderStates } from "@/contexts/UpgraderContext/types";

const UpgraderGameProgressSpinner = () => {
  const { round, setRound } = useUpgraderContext();

  const [ticker, setTicker] = useState(0);
  const [animation, setAnimation] = useState({
    R: 0.99935,
    S: 0.01,
    tf: 0,
    vi: 0,
    LOGR: 0,
    dist: 0,
    loopCount: 0,
    OFFSET_WIDTH: 1800,
    offset: 0,
    arrowInRegion: false,
    startTime: 0,
    done: true,
  });
  const [destroyed, setDestroyed] = useState(false);

  useEffect(() => {
    if (round.state === EUpgraderStates.ROLLING) {
      spin(round.rolled);
    }
  });

  const d_mod = (vi: number, t: number) => {
    return (vi * (Math.pow(animation.R, t) - 1)) / animation.LOGR;
  };

  const getTf = (vi: number) => {
    return (Math.log(animation.S) - Math.log(vi)) / animation.LOGR;
  };

  const getVi = (df: number) => {
    return animation.S - df * animation.LOGR;
  };

  // Derived computations for component
  const hexagonEdgeLength = () => {
    try {
      const hexagonInner = document.getElementById("innerHexagon");
      if (!hexagonInner) return 0;
      const hexagonInnerSize = hexagonInner.getBoundingClientRect();
      const hexagonInnerHeight = hexagonInnerSize.height;

      return (hexagonInnerHeight / 2) * 0.95;
    } catch (err) {
      return 0;
    }
  };

  const hexagonSize = {
    width: parseFloat((hexagonEdgeLength() * Math.sqrt(3)).toFixed(2)),
    height: hexagonEdgeLength() * 2,
  };

  const edgeIndex = Math.floor(animation.offset / (animation.OFFSET_WIDTH / 6));

  const arrowPosition = () => {
    const position = getArrowPosition(animation.offset);
    return { x: `${position.x}px`, y: `${position.y}px` };
  };

  const arrowTransform = () => {
    const arrowRotation = getArrowRotation(edgeIndex);
    const arrowTranslate = getArrowTranslate(edgeIndex);

    return `rotate(${
      arrowRotation + animation.loopCount * 0
    }deg) ${arrowTranslate}`;
  };

  // Initialize component
  useEffect(() => {
    setTicker((prev) => prev + 1);
    return () => setDestroyed(true);
  }, []);

  const getHexagonLine = (edgeIndex: number) => {
    let startingPoint = { x: 0, y: 0 };
    let endingPoint = { x: 0, y: 0 };
    const edgeLength = hexagonEdgeLength();

    switch (edgeIndex) {
      case 0:
        startingPoint = { x: (edgeLength / 2) * Math.sqrt(3), y: 0 };
        endingPoint = { x: edgeLength * Math.sqrt(3), y: edgeLength / 2 };
        break;
      case 1:
        startingPoint = { x: edgeLength * Math.sqrt(3), y: edgeLength / 2 };
        endingPoint = { x: edgeLength * Math.sqrt(3), y: (3 * edgeLength) / 2 };
        break;
      case 2:
        startingPoint = {
          x: edgeLength * Math.sqrt(3),
          y: (3 * edgeLength) / 2,
        };
        endingPoint = { x: (edgeLength / 2) * Math.sqrt(3), y: 2 * edgeLength };
        break;
      case 3:
        startingPoint = {
          x: (edgeLength / 2) * Math.sqrt(3),
          y: 2 * edgeLength,
        };
        endingPoint = { x: 0, y: (3 * edgeLength) / 2 };
        break;
      case 4:
        startingPoint = { x: 0, y: (3 * edgeLength) / 2 };
        endingPoint = { x: 0, y: edgeLength / 2 };
        break;
      case 5:
        startingPoint = { x: 0, y: edgeLength / 2 };
        endingPoint = { x: (edgeLength / 2) * Math.sqrt(3), y: 0 };
        break;
    }

    return { startingPoint, endingPoint };
  };

  const getArrowRotation = (offset: number) => {
    switch (offset) {
      case 0:
        return 30;
      case 1:
        return 90;
      case 2:
        return 150;
      case 3:
        return 210;
      case 4:
        return 270;
      case 5:
        return 330;
    }

    return 0;
  };

  const getArrowTranslate = (offset: number) => {
    switch (offset) {
      case 0:
        return `translate(-62.5%, 25%)`;
      case 1:
        return `translate(-50%, 100%)`;
      case 2:
        return `translate(25%, 112.5%)`;
      case 3:
        return `translate(87.5%, 62.5%)`;
      case 4:
        return `translate(50%, 0%)`;
      case 5:
        return `translate(0%, -25%)`;
    }
  };

  const getArrowPosition = (offset: number) => {
    const hexagonLine = getHexagonLine(edgeIndex);
    const slopeAngle = Math.atan2(
      hexagonLine.endingPoint.y - hexagonLine.startingPoint.y,
      hexagonLine.endingPoint.x - hexagonLine.startingPoint.x
    );
    const interpolationRatio =
      (offset % (animation.OFFSET_WIDTH / 6)) / (animation.OFFSET_WIDTH / 6);
    const interpolationAmount = hexagonEdgeLength() * interpolationRatio;

    const positionOnLine = {
      x:
        hexagonLine.startingPoint.x +
        interpolationAmount * Math.cos(slopeAngle),
      y:
        hexagonLine.startingPoint.y +
        interpolationAmount * Math.sin(slopeAngle),
    };

    return positionOnLine;
  };

  const calculateDist = (ticket: number) => {
    animation.LOGR = Math.log(animation.R);

    const spinnerWidth = animation.OFFSET_WIDTH;
    animation.dist = spinnerWidth * ticket;

    const distMax = 4;
    const distMin = 3;
    const rndDist = Math.round(
      Math.random() * (distMax - distMin + 1) + distMin
    );
    animation.dist += round.fastAnimation
      ? spinnerWidth
      : spinnerWidth * rndDist;
  };

  const spin = (ticket: number) => {
    animation.R = round.fastAnimation ? 0.9965 : 0.99935;
    calculateDist(ticket);

    animation.vi = getVi(animation.dist);
    animation.tf = getTf(animation.vi);

    animation.loopCount = 0;
    animation.offset = 0;
    animation.startTime = Date.now();
    animation.done = false;

    update();
  };

  const update = () => {
    let t = Date.now() - animation.startTime;
    if (t > animation.tf) t = animation.tf;

    const deg = d_mod(animation.vi, t);
    animation.offset = deg;
    if (animation.offset > animation.OFFSET_WIDTH) {
      animation.loopCount++;
      animation.offset %= animation.OFFSET_WIDTH;
    }

    const currentTicket =
      Math.floor((animation.offset / animation.OFFSET_WIDTH) * 100000000000) /
      100000000000;

    let arrowInRegion = false;
    if (
      (round.rollType === "UNDER" && currentTicket < round.chance) ||
      (round.rollType === "OVER" && currentTicket >= 1 - round.chance)
    )
      arrowInRegion = true;
    animation.arrowInRegion = arrowInRegion;

    const maxTf = Math.max(animation.tf);

    if (destroyed) return;

    if (t < maxTf) {
      requestAnimationFrame(update);
    } else {
      setTimeout(() => {}, 500);
      setTimeout(
        () => {
          arrowToStart();
        },
        round.fastAnimation ? 2750 : 2750
      );
    }
  };

  const arrowToStart = () => {
    let currentOffset = animation.offset;
    currentOffset -= 20;
    if (currentOffset < 0) currentOffset = 0;
    animation.offset = currentOffset;

    if (currentOffset === 0) {
      animation.done = true;
      setRound((prev) => ({ ...prev, state: EUpgraderStates.FINISHED }));
      return;
    }
    requestAnimationFrame(arrowToStart);
  };

  return (
    <div
      className="upgrader-game-progress-spinner"
      style={{
        width: `${hexagonSize.width}px`,
        height: `${hexagonSize.height}px`,
      }}
    >
      <div className="wrap">
        <div
          className={`arrow ${animation.done ? "starter" : ""}`}
          style={{
            left: arrowPosition().x,
            top: arrowPosition().y,
            transform: arrowTransform(),
            opacity: animation.arrowInRegion ? 1 : 0.5,
          }}
        >
          <Image
            src="/assets/img/games/upgrader/arrow.png"
            alt="Arrow"
            width={50}
            height={50}
          />
        </div>
      </div>
    </div>
  );
};

export { UpgraderGameProgressSpinner };
