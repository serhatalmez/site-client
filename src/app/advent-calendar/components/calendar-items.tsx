import type { AdventDayInterface } from "@/features/advent/types";

import CalendarItemBox from "./calendar-item-box";

const CalendarItems = ({ items }: { items: AdventDayInterface[] }) => {
  return (
    <div className="z-20 flex flex-wrap items-start justify-center gap-2">
      {items.map((item, index) => (
        <CalendarItemBox key={index} item={item} day={index + 1} />
      ))}
    </div>
  );
};

export default CalendarItems;
