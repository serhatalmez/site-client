import type { FunctionComponent, SVGProps } from "react";

interface IGame {
  name: string;
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
  routes: string[];
}

export type { IGame };
