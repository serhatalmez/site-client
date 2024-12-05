interface Position {
  x: number;
  y: number;
}

interface Ball {
  body?: Matter.Body;

  multiplier: number;
  animationFrameId?: number;
  payoutIndex?: number;

  dropPosition?: Position;
  vx: number;
  vy: number;

  id: string;
}

export type { Ball, Position };
