import type { MessageDescriptor } from "@lingui/core";
import type { FunctionComponent, SVGProps } from "react";

interface GameType {
  name: string | MessageDescriptor;
  labelDefault: string;
  icon: FunctionComponent<SVGProps<SVGSVGElement>>;
  routes: string[];
}

export type { GameType };
