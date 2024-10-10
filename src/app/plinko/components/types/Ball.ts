interface Position {
  x: number;
  y: number;
}

interface Ball {
  body: Matter.Body;
  path: ("L" | "R")[];
  multiplier: number;
  id: number;
}

export type { Ball, Position };
