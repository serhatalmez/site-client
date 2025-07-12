import type { FunctionComponent, SVGProps } from "react";

interface GameType {
  name: string;
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
  routes: string[];
}

export type { GameType };
