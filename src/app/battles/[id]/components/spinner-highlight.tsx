import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { EBattlePlayerMode } from "@/features/battles/constants";
import type { IBattleUser } from "@/features/battles/types";

interface SpinnerHighlightProps {
  user?: IBattleUser;
  state: string;
  isEnded: boolean;
  amountWon?: (id: string) => number | undefined;
  slots?: number;
  seat: number;
  versus?: EBattlePlayerMode;
}

export const SpinnerHighlight = ({
  user,
  state,
  isEnded,
  amountWon,
  seat,
  versus,
}: SpinnerHighlightProps) => {
  const getHighlightImage = () => {
    if (!versus) return "spinner-highlight.webp";

    if (user?.displayName && state === "PREPARING")
      return "spinner-highlight-ready.webp";

    if (isEnded) {
      return amountWon && amountWon(user?.id ?? "") === 0
        ? "spinner-highlight-lost.webp"
        : "spinner-highlight-ready.webp";
    }

    return "spinner-highlight.webp";
  };

  const highlightClasses: Record<EBattlePlayerMode, Record<number, string>> = {
    [EBattlePlayerMode.ONE_V_ONE]: {
      0: "-top-6",
      1: "-top-6",
    },
    [EBattlePlayerMode.TWO_V_TWO]: {
      0: "-top-6",
      1: "-top-6",
      2: "-bottom-6 rotate-180",
      3: "-bottom-6 rotate-180",
    },
    [EBattlePlayerMode.ONE_V_ONE_V_ONE]: {
      0: "-top-6",
      1: "-top-6",
      2: "-bottom-6 rotate-180",
    },
    [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: {
      0: "-top-6",
      1: "-bottom-6 rotate-180",
      2: "-top-6",
      3: "-bottom-6 rotate-180",
    },
  };

  return (
    <Image
      src={`/assets/v2/battle/${getHighlightImage()}`}
      className={twMerge(
        "pointer-events-none absolute z-10",
        highlightClasses[versus ?? EBattlePlayerMode.ONE_V_ONE][seat],
      )}
      alt="Spinner Highlight"
      width={250}
      height={272}
    />
  );
};
