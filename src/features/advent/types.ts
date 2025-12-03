type CalendarItemState = "LOCKED" | "UNLOCKED" | "CLAIMED";

interface CalendarItem {
  id: number;
  state: CalendarItemState;
}

interface CalendarItemsProps {
  items: CalendarItem[];
}
export type { CalendarItem, CalendarItemsProps };
