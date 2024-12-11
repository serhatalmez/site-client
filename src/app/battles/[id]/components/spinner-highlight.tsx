import Image from "next/image";
import { twMerge } from "tailwind-merge";

import type { IBattleUser } from "@/features/battles/types";

interface SpinnerHighlightProps {
  user?: IBattleUser;
  state: string;
  isEnded: boolean;
  amountWon?: (id: string) => number | undefined;
  slots?: number;
  seat: number;
  versus?: string;
}

export const SpinnerHighlight = ({
  user,
  state,
  isEnded,
  amountWon,
  slots,
  seat,
  versus,
}: SpinnerHighlightProps) => {
  const getHighlightImage = () => {
    if (!versus) return "spinner-highlight.webp";

    if (user && state === "PREPARING") return "spinner-highlight-ready.webp";

    if (isEnded) {
      return amountWon && amountWon(user?.id ?? "") === 0
        ? "spinner-highlight-lost.webp"
        : "spinner-highlight-ready.webp";
    }

    return "spinner-highlight.webp";
  };

  const getClassNames = () => {
    if (!versus) return "absolute -top-6";

    const baseClass = "absolute -top-6";
    const bottomClass = "-bottom-2.5 top-auto rotate-180";
    const topClass = "-top-2.5 bottom-auto rotate-0";

    return twMerge(
      baseClass,
      slots === 2 && seat === 1 && bottomClass,
      slots === 3 && seat === 2 && bottomClass,
      ((slots === 4 && seat === 2) || seat === 3) && bottomClass,
      versus === "2vs2" && seat === 1 && bottomClass,
      versus === "2vs2" && seat === 2 && topClass,
    );
  };

  return (
    <Image
      src={getHighlightImage()}
      className={getClassNames()}
      alt="Spinner Highlight"
      width={250}
      height={272}
    />
  );
};
