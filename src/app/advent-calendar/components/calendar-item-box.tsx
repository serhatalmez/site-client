import Image from "next/image";

import Check from "@/icons/check.svg";
import TierLocked from "@/icons/tier_locked.svg";
import TierUnlocked from "@/icons/tier_unlocked.svg";

enum CalendarItemStateIcon {
  LOCKED = TierLocked,
  UNLOCKED = TierUnlocked,
  CLAIMED = Check,
}

import type { CalendarItem } from "@/features/advent/types";
import { cn } from "@/lib/utils";
const CalendarItemBox = ({ item }: { item: CalendarItem }) => {
  const IconComponent = CalendarItemStateIcon[
    item.state
  ] as unknown as React.FC<React.SVGProps<SVGSVGElement>>;
  return (
    <div
      className={cn(
        "grow-0 self-stretch order-2 relative flex h-44 w-40 items-center justify-center rounded-2xl border border-[#272D3C] bg-gradient-to-t from-[#14171E] to-[#24293A] p-3",
        item.id === 24 && "to-[#3A3224] from-[#1E1C14]",
      )}
    >
      <div className="absolute left-0 top-0 flex w-full items-center justify-between p-3">
        <span className="font-medium text-light-4">{item.id + 1}</span>
        <IconComponent
          className={cn(
            "size-[14px]",
            item.state === "CLAIMED" ? "text-green-1" : "text-light-4",
          )}
        />
      </div>
      <Image
        src={`https://cdn.csgold.bet/assets/v2/advent-2025/days/day_${item.id + 1}.webp`}
        alt={`Day ${item.id + 1}`}
        fill
        className={cn(
          "object-contain p-3",
          item.state === "LOCKED" &&
            "grayscale opacity-40 mix-blend-multiply brightness-0",
        )}
      />
    </div>
  );
};

export default CalendarItemBox;
