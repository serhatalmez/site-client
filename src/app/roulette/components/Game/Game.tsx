/* eslint-disable react-hooks/exhaustive-deps */
// components/RouletteGame.tsx
import { useEffect, useState, useRef } from "react";
import Image from "next/image";

import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";

import "@/app/roulette/components/Game/Game.scss";
import { ERouletteStates } from "@/contexts/RouletteContext/types";

interface AnimationState {
  EL_SIZE: number;
  SPINNER_VIEW_WIDTH: number;
  SPINNER_TOTAL_WIDTH: number;
  R: number;
  S: number;
  tf: number;
  vi: number;
  LOGR: number;
  dist: number;
  distWithoutWobble: number;
  offsetIndex: number;
  offsetX: number;
  startTime: number;
}

const Game = () => {
  const { round, history, startingAt } = useRouletteContext();

  const [spinnerIndexes] = useState<number[]>([
    1, 14, 2, 13, 3, 12, 4, 0, 11, 5, 10, 6, 9, 7, 8,
  ]);

  const [animation, setAnimation] = useState<AnimationState>({
    EL_SIZE: 94 + 2 * 7,
    SPINNER_VIEW_WIDTH: 450,
    SPINNER_TOTAL_WIDTH: 0,
    R: 0.999,
    S: 0.01,
    tf: 0,
    vi: 0,
    LOGR: 0,
    dist: 0,
    distWithoutWobble: 0,
    offsetIndex: 0,
    offsetX: 0,
    startTime: 0,
  });

  const getTf = (vi: number) => {
    return (Math.log(animation.S) - Math.log(vi)) / animation.LOGR;
  };

  const getVi = (df: number) => {
    return animation.S - df * animation.LOGR;
  };

  const d_mod = (vi: number, t: number) => {
    return (vi * (Math.pow(animation.R, t) - 1)) / animation.LOGR;
  };

  const spinnerEl = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    init();

    return () => {
      window.removeEventListener("resize", getScreenSizes);
    };
  }, []);

  useEffect(() => {
    if (round.state === ERouletteStates.SPINNING && round.result) {
      const currentTime = Date.now();
      const timeElapsed = currentTime - startingAt;

      spin(round.result, round.wobble);
    }
  }, [round.result, round.state, round.wobble, startingAt]);

  const init = () => {
    // @ts-ignore
    spinnerEl.current = document.getElementById("spinner");
    window.addEventListener("resize", getScreenSizes);
    getScreenSizes();
  };

  const numberToColor = (num: number): string => {
    if (num >= 1 && num <= 7) return "red";
    else if (num >= 8 && num <= 14) return "black";
    else return "gold";
  };

  const getScreenSizes = () => {
    if (spinnerEl.current) {
      const rect = spinnerEl.current.getBoundingClientRect();
      setAnimation((prevState) => ({
        ...prevState,
        SPINNER_VIEW_WIDTH: rect.width,
        offsetX: rect.width * 2,
      }));
    }
  };

  const calculateDist = (index: number, wobble: number) => {
    const LOGR = Math.log(animation.R);

    const max = animation.EL_SIZE / 2 - 10;
    const min = -(animation.EL_SIZE / 2) + 10;
    const w = Math.floor(wobble * (max - min + 1) + min);

    const dist = index * animation.EL_SIZE + w;
    const SPINNER_TOTAL_WIDTH = spinnerIndexes.length * animation.EL_SIZE;

    const distMax = 7;
    const distMin = 5;
    const rndDist = Math.round(wobble * (distMax - distMin + 1) + distMin);
    const finalDist = dist + SPINNER_TOTAL_WIDTH * rndDist;

    setAnimation((prevState) => ({
      ...prevState,
      dist: finalDist,
      distWithoutWobble: finalDist - w,
      SPINNER_TOTAL_WIDTH,
      LOGR,
    }));
  };

  const calculateOffsetIndex = (deg: number): number => {
    return Math.floor(
      ((deg + animation.EL_SIZE / 2) % animation.SPINNER_TOTAL_WIDTH) /
        animation.EL_SIZE
    );
  };

  const view = (roll: number) => {
    getScreenSizes();
    const index = spinnerIndexes.indexOf(roll);
    if (spinnerEl.current) {
      spinnerEl.current.style.transition = "none";
    }
    calculateDist(index, 0.5);
    setAnimation((prevState) => ({
      ...prevState,
      offsetX: prevState.dist,
      offsetIndex: calculateOffsetIndex(prevState.dist),
    }));
  };

  const spin = (roll: number, wobble: number, startTime?: number) => {
    const index = spinnerIndexes.indexOf(roll);
    calculateDist(index, wobble);

    const vi = getVi(animation.dist);
    const tf = getTf(vi);

    setAnimation((prevState) => ({
      ...prevState,
      vi,
      tf,
      startTime: startTime || Date.now(),
    }));

    const roundId = round.id;

    if (spinnerEl.current) {
      spinnerEl.current.style.transition = "none";
    }
    
    update(roundId);
  };

  const update = (roundId: number) => {
    getScreenSizes();
    let t = Date.now() - animation.startTime;
    if (t > animation.tf) {
      t = animation.tf;
    }

    const deg = d_mod(animation.vi, t);
    setAnimation((prevState) => ({
      ...prevState,
      offsetX: deg,
    }));

    let maxTf = -1;
    maxTf = Math.max(maxTf, animation.tf);

    setAnimation((prevState) => ({
      ...prevState,
      offsetIndex: calculateOffsetIndex(deg),
    }));

    if (roundId !== round.id) {
      if (round.state === "PREPARATION") {
        view(history[history.length - 1]);
      }
      return;
    }

    if (t < maxTf) {
      requestAnimationFrame(() => update(roundId));
    } else {
      if (t < maxTf + 500) {
        if (spinnerEl.current) {
          spinnerEl.current.style.transition =
            "transform 1500ms cubic-bezier(0, 0, 0.28, 1) 500ms";
        }
        setAnimation((prevState) => ({
          ...prevState,
          offsetX: prevState.distWithoutWobble,
        }));
        setTimeout(() => {
          // Emit an event or call a function after the animation finalizes
        }, 1450);
      }
    }
  };

  const getSpinnerTransform = () => {
    const view =
      -animation.offsetX +
      animation.SPINNER_VIEW_WIDTH / 2 -
      animation.EL_SIZE / 2;

    return `translateX(${view}px)`;
  };

  return (
    <div className="scoped-class-games-roulette-game">
      <div className="spinner-container">
        <div
          className="spinner-items"
          id="spinner"
          style={{ transform: getSpinnerTransform() }}
        >
          <div className="faded-top-border"></div>
          <div className="faded-bot-border"></div>

          {[...Array(10)].map((_, replicator) => (
            <div className="items-replicator" key={replicator}>
              {spinnerIndexes.map((number, index) => (
                <div
                  key={`spinner-el${number}`}
                  className={`spinner-item spinner-el-${numberToColor(
                    number
                  )} ${index === animation.offsetIndex ? "glow" : ""} ${
                    index === animation.offsetIndex &&
                    round.state === ERouletteStates.FINISHED
                      ? "scaleup"
                      : ""
                  }`}
                >
                  <Image
                    width={94}
                    height={94}
                    src={`/assets/img/games/roulette/${numberToColor(
                      number
                    )}-inner.svg`}
                    alt={`${numberToColor(number)} inner`}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="gradient-left"></div>
        <div className="gradient-right"></div>
        <div className="pointer"></div>
      </div>
    </div>
  );
};

export { Game };
