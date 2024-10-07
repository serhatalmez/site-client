interface Position {
  x: number;
  y: number;
}

interface Ball {
  body: Matter.Body;
  path: ("L" | "R")[];
  index: number;
  lastRowHit: number;
  multiplier: number;
  anchor: Matter.Body;
  id: number;
}

export type { Ball, Position };
