"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import Image from "next/image";
import { useUpgraderContext } from "@/contexts/UpgraderContext/UpgraderContext";
import "@/app/upgrader/components/Game/Spinner/Spinner.scss";
import { EUpgraderStates } from "@/contexts/UpgraderContext/types";

// Helper function for linear interpolation
const lerp = (start: number, end: number, t: number) =>
  start + (end - start) * t;

// Improved easing function for more dynamic motion
const easeInOutQuad = (t: number) =>
  t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

const UpgraderGameProgressSpinner = () => {
  const { round, setRound } = useUpgraderContext();
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);
  const [hexagonEdgeLength, setHexagonEdgeLength] = useState(200);

  const controls = useAnimation(); // Framer Motion animation controls

  useEffect(() => {
    const updateHexagonPoints = () => {
      let hexEdgeLength = 200;
      const hexagonInner = document.getElementById("innerHexagon");

      if (hexagonInner) {
        const hexagonInnerSize = hexagonInner.getBoundingClientRect();
        const hexagonInnerHeight = hexagonInnerSize.height;
        hexEdgeLength = (hexagonInnerHeight / 2) * 0.95;
        setHexagonEdgeLength(hexEdgeLength);
      }

      const newPoints = [
        { x: (hexEdgeLength * Math.sqrt(3)) / 2, y: 0 }, // Top-right corner
        { x: hexEdgeLength * Math.sqrt(3), y: hexEdgeLength / 2 }, // Right edge
        { x: hexEdgeLength * Math.sqrt(3), y: hexEdgeLength * 1.5 }, // Bottom-right corner
        { x: (hexEdgeLength * Math.sqrt(3)) / 2, y: hexEdgeLength * 2 }, // Bottom-left corner
        { x: 0, y: hexEdgeLength * 1.5 }, // Left edge
        { x: 0, y: hexEdgeLength / 2 }, // Top-left corner
      ];

      setPoints(newPoints);
    };

    updateHexagonPoints();
    window.addEventListener("resize", updateHexagonPoints); // Recalculate points on resize
    return () => window.removeEventListener("resize", updateHexagonPoints);
  }, []);

  useEffect(() => {
    if (round.state === EUpgraderStates.ROLLING) {
      startSpin();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round]);

  const startSpin = async () => {
    const totalRotations = 6;
    const animationDuration = round.fastAnimation ? 2.5 : 10;
    const fullPath = points.length * totalRotations;

    const keyframes = Array(fullPath + 1)
      .fill(0)
      .map((_, i) => {
        const progress = i / fullPath;
        console.log(progress);
        return calculateArrowPosition(progress);
      });

    const rotationKeyframes = Array(fullPath + 1)
      .fill(0)
      .map((_, i) => (i * 60) % 360); // 60 degrees for each hexagon side

    await controls.start({
      x: keyframes.map((pos) => pos.x),
      y: keyframes.map((pos) => pos.y),
      rotate: rotationKeyframes,
      transition: {
        duration: animationDuration,
        ease: "easeInOut",
      },
    });

    finishSpin();
  };

  const finishSpin = () => {
    controls.stop();
    setRound((prev) => ({ ...prev, state: EUpgraderStates.FINISHED }));
  };

  // Calculate the arrow's position based on the progress around the hexagon
  const calculateArrowPosition = (progress: number) => {
    const totalEdges = points.length;
    const edgeLength = 1 / totalEdges;
    const edgeIndex = Math.floor(progress / edgeLength);
    const t = (progress % edgeLength) / edgeLength;

    const start = points[edgeIndex];
    const end = points[(edgeIndex + 1) % totalEdges];

    const x = lerp(start.x, end.x, easeInOutQuad(t));
    const y = lerp(start.y, end.y, easeInOutQuad(t));

    return { x, y };
  };

  if (points.length <= 0) {
    return <div>Loading...</div>;
  }

  return (
    <div className="scoped-class-games-upgrader-game-progress-spinner">
      <div className="wrap">
        <motion.div
          className={`arrow ${
            round.state === EUpgraderStates.FINISHED ? "starter" : ""
          }`}
          animate={controls}
          initial={{ x: points[0]?.x, y: points[0]?.y, rotate: 0 }}
          style={{
            position: "absolute",
            width: "25px",
            height: "25px",
            transform: "translate(-50%, -50%)",
          }}
        >
          <Image
            src="/assets/img/games/upgrader/arrow.png"
            alt="Arrow"
            width={25}
            height={25}
          />
        </motion.div>
      </div>
    </div>
  );
};

export { UpgraderGameProgressSpinner };
