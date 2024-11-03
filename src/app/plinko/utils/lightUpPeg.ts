import * as Matter from "matter-js";

const lightUpPeg = (
  peg: Matter.Body,
  engine: Matter.Engine,
  originalRadius: number,
) => {
  const { render } = engine;
  const maxRadius = originalRadius * 2;

  const expandDuration = 150;
  const shrinkDuration = 250;

  const easeOutQuad = (t: number) => t * (2 - t);
  const easeInQuad = (t: number) => t * t;

  let startTime: number | null = null;
  let isExpanding = true;
  let currentRadius = originalRadius;
  let isAnimating = false;
  let additionalHit = false;

  const sensor = Matter.Bodies.circle(
    peg.position.x,
    peg.position.y,
    originalRadius,
    {
      isSensor: true,
      isStatic: true,
      render: {
        visible: false,
      },
    },
  );

  Matter.World.add(engine.world, sensor);

  const animateLightUp = (time: number) => {
    if (!startTime) {
      startTime = time;
    }

    const elapsed = time - startTime;
    let progress;

    if (isExpanding) {
      progress = Math.min(elapsed / expandDuration, 1);
      const easedProgress = easeOutQuad(progress);
      const newRadius =
        currentRadius + (maxRadius - currentRadius) * easedProgress;

      Matter.Body.scale(
        sensor,
        newRadius / originalRadius,
        newRadius / originalRadius,
      );
      drawBackgroundCircle(
        sensor.position.x,
        sensor.position.y,
        newRadius,
        render,
      );

      if (progress < 1) {
        requestAnimationFrame(animateLightUp);
      } else {
        startTime = null;
        currentRadius = newRadius;
        isExpanding = false;
        requestAnimationFrame(animateLightUp);
      }
    } else {
      progress = Math.min(elapsed / shrinkDuration, 1);
      const easedProgress = easeInQuad(progress);
      const newRadius =
        maxRadius - (maxRadius - originalRadius) * easedProgress;

      Matter.Body.scale(
        sensor,
        newRadius / originalRadius,
        newRadius / originalRadius,
      );
      drawBackgroundCircle(
        sensor.position.x,
        sensor.position.y,
        newRadius,
        render,
      );

      if (progress < 1) {
        requestAnimationFrame(animateLightUp);
      } else {
        startTime = null;
        currentRadius = originalRadius;
        isAnimating = false;

        Matter.World.remove(engine.world, sensor);

        if (additionalHit) {
          additionalHit = false;
          isExpanding = true;
          requestAnimationFrame(animateLightUp);
        }
      }
    }
  };

  const drawBackgroundCircle = (
    x: number,
    y: number,
    radius: number,
    render: Matter.Render,
  ) => {
    const canvas = document.querySelector("canvas");

    const ctx = canvas?.getContext("2d");

    if (!ctx) {
      return;
    }

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = "rgba(153, 153, 187, 0.5)";
    ctx.fill();
    ctx.closePath();
  };

  if (!isAnimating) {
    isAnimating = true;
    isExpanding = true;
    requestAnimationFrame(animateLightUp);
  } else {
    additionalHit = true;
  }
};

export { lightUpPeg };
