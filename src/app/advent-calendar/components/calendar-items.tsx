import type { CalendarItemsProps } from "@/features/advent/types";

import CalendarItemBox from "./calendar-item-box";

const CalendarItems = ({ items }: CalendarItemsProps) => {
  return (
    <div className="z-20 flex flex-wrap items-start justify-center gap-2">
      {Array.from({ length: 25 }).map((_, index) => (
        <CalendarItemBox key={index} item={{ id: index, state: "LOCKED" }} />
      ))}
    </div>
  );
};
export default CalendarItems;
