import * as Matter from "matter-js";

const movePayoutDown = (payout: Matter.Body, originalY: number) => {
  const moveAmount = 10;
  const downDuration = 150;
  const upDuration = 250;

  const easeOutQuad = (t: number) => t * (2 - t);
  const easeInCubic = (t: number) => t * t * t;

  let startTime: number | null = null;
  let isAnimating = false;
  let currentY = payout.position.y;
  let additionalHit = false;

  const animateDown = (time: number) => {
    if (!startTime) {
      startTime = time;
    }
    const elapsed = time - startTime;

    const progress = Math.min(elapsed / downDuration, 1);
    const easedProgress = easeOutQuad(progress);

    const newY = currentY + moveAmount * easedProgress;
    Matter.Body.setPosition(payout, {
      x: payout.position.x,
      y: newY,
    });

    if (progress < 1) {
      requestAnimationFrame(animateDown);
    } else {
      startTime = null;
      currentY = newY; // Update the currentY after moving down
      requestAnimationFrame(animateUp);
    }
  };

  const animateUp = (time: number) => {
    if (!startTime) {
      startTime = time;
    }
    const elapsed = time - startTime;

    const progress = Math.min(elapsed / upDuration, 1);
    const easedProgress = easeInCubic(progress);

    const newY = originalY + moveAmount * (1 - easedProgress);
    Matter.Body.setPosition(payout, {
      x: payout.position.x,
      y: newY,
    });

    if (progress < 1) {
      requestAnimationFrame(animateUp);
    } else {
      startTime = null;
      currentY = originalY; // Ensure we reset back to the originalY
      isAnimating = false;

      if (additionalHit) {
        additionalHit = false;
        requestAnimationFrame(animateDown);
      }
    }
  };

  // Trigger movement if not already animating
  if (!isAnimating) {
    isAnimating = true;
    requestAnimationFrame(animateDown);
  } else {
    // If the payout is already animating, flag that it was hit again
    additionalHit = true;
  }
};

export { movePayoutDown };
