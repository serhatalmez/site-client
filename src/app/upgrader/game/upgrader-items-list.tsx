import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Coin from "@/icons/coin.svg";
import HighestPrice from "@/icons/highest_price.svg";
import LowestPrice from "@/icons/lowest_price.svg";

const PRICE_RANGES = [
  "All",
  "500.00+",
  "250.00 - 500.00",
  "100.00 - 250.00",
  "25.00 - 100.00",
  "10.00 - 25.00",
  "5.00 - 10.00",
  "0.50 - 5.00",
] as const;

const SORT_OPTIONS = [
  {
    label: "Price Ascending",
    icon: <LowestPrice className="size-[14px] text-yellow-2" />,
  },
  {
    label: "Price Descending",
    icon: <HighestPrice className="size-[14px] text-yellow-2" />,
  },
] as const;

import SearchIcon from "@/icons/search.svg";
const UpgraderItemsList = () => {
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex w-full justify-between gap-3">
        <div className="flex h-11 w-full items-center gap-2 rounded bg-dark-2 px-4 py-3">
          <SearchIcon className="size-[18px] text-light-4" />
          <Input
            type="text"
            placeholder="Search items..."
            className="w-full bg-transparent p-0 text-light-3 placeholder:text-light-5 focus:outline-none"
            variant="transparent"
          />
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="All" onValueChange={() => {}}>
            <SelectTrigger className="h-11 rounded bg-dark-2 text-xs">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              {PRICE_RANGES.map((range) => (
                <SelectItem
                  key={range}
                  value={range}
                  className="text-xs"
                  icon={<Coin className="size-[14px]" />}
                >
                  {range}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select defaultValue="Price Ascending" onValueChange={() => {}}>
            <SelectTrigger className="h-11 rounded bg-dark-2 text-xs">
              <SelectValue placeholder="Price Ascending" />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((option) => (
                <SelectItem
                  key={option.label}
                  value={option.label}
                  className="text-xs"
                  icon={option.icon}
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default UpgraderItemsList;
