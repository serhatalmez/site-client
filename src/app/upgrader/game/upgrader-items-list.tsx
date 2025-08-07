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
  "Play Amount+",
  "Play Amount - 500.00",
  "Play Amount - 250.00",
  "Play Amount - 100.00",
  "Play Amount - 25.00",
  "Play Amount - 10.00",
  "Play Amount - 5.00",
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

import { Trans } from "@lingui/react/macro";
import { useEffect, useState } from "react";

import ItemCard from "@/app/battles/[id]/components/item-cards/item-card";
import type { UpgraderSkinInterface } from "@/features/upgrader/types";
import SearchIcon from "@/icons/search.svg";
import { getPriceColorKey } from "@/utils/price-to-color";
const UpgraderItemsList = ({
  handleSelectSkin,
  currentPlayAmount,
  initialData,
}: {
  handleSelectSkin: (skin: UpgraderSkinInterface, value: number) => void;
  currentPlayAmount: number;
  initialData: UpgraderSkinInterface[];
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPriceRange, setSelectedPriceRange] = useState("All");
  const [selectedSortOption, setSelectedSortOption] =
    useState("Price Descending");

  useEffect(() => {
    setSearchQuery("");
    setSelectedPriceRange("All");
    setSelectedSortOption("Price Descending");
  }, [initialData]);

  const filterData = (data: UpgraderSkinInterface[]) => {
    return data.filter((item) => {
      const matchesPriceRange =
        (selectedPriceRange === "All" && item.price >= currentPlayAmount) ||
        (selectedPriceRange === "Play Amount+" &&
          item.price >= currentPlayAmount) ||
        (selectedPriceRange === "Play Amount - 500.00" &&
          item.price >= currentPlayAmount &&
          item.price < 500) ||
        (selectedPriceRange === "Play Amount - 250.00" &&
          item.price >= currentPlayAmount &&
          item.price < 250) ||
        (selectedPriceRange === "Play Amount - 100.00" &&
          item.price >= currentPlayAmount &&
          item.price < 100) ||
        (selectedPriceRange === "Play Amount - 25.00" &&
          item.price >= currentPlayAmount &&
          item.price < 25) ||
        (selectedPriceRange === "Play Amount - 10.00" &&
          item.price >= currentPlayAmount &&
          item.price < 10) ||
        (selectedPriceRange === "Play Amount - 5.00" &&
          item.price >= currentPlayAmount &&
          item.price < 5);

      return matchesPriceRange;
    });
  };

  const sortData = (data: UpgraderSkinInterface[]) => {
    if (selectedSortOption === "Price Ascending") {
      return data.sort((a, b) => a.price - b.price);
    } else if (selectedSortOption === "Price Descending") {
      return data.sort((a, b) => b.price - a.price);
    }
    return data;
  };

  const filteredData = filterData(initialData);
  const sortedData = sortData(filteredData).filter(
    (item) =>
      item.name?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false,
  );
  const displayData = sortedData.length > 0 ? sortedData : initialData;

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex w-full justify-between gap-3 max-md:flex-col">
        <div className="flex h-11 w-full items-center gap-2 rounded bg-dark-2 px-4 py-3">
          <SearchIcon className="size-[18px] text-light-4" />
          <Input
            type="text"
            placeholder={
              <Trans id="upgrade.search.items">Search items...</Trans>
            }
            className="w-full bg-transparent p-0 text-light-3 placeholder:text-light-5 focus:outline-none"
            variant="transparent"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="All" onValueChange={setSelectedPriceRange}>
            <SelectTrigger className="h-11 rounded bg-dark-2 text-xs">
              <SelectValue
                placeholder={<Trans id="price.range.all">All</Trans>}
              />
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
          <Select
            defaultValue="Price Descending"
            onValueChange={setSelectedSortOption}
          >
            <SelectTrigger className="h-11 truncate rounded bg-dark-2 text-xs">
              <SelectValue
                placeholder={
                  <Trans id="price.sort.descending">Price Descending</Trans>
                }
              />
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
      <div className="relative mt-0 grid h-fit w-full grid-cols-2 justify-between gap-3 overflow-hidden md:grid-cols-4 lg:grid-cols-7">
        {displayData.length === 0 ? (
          <div className="col-span-7 flex items-center justify-center pt-12 text-light-3">
            No items found
          </div>
        ) : (
          <>
            {displayData.slice().map((item) => {
              item.color = getPriceColorKey(item.price, 100);

              return (
                <div key={item.id} className="w-full min-w-0">
                  <ItemCard
                    onClick={() => handleSelectSkin(item, item.price)}
                    item={{
                      ...item,
                      name: item.name || "",
                      odds: 0,
                      ticketStart: 0,
                      ticketEnd: 0,
                      imageUrl: item.imageUrl || "",
                      price: item.price || 0,
                      color: item.color || "white",
                    }}
                    upgrader={true}
                  />
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
};

export default UpgraderItemsList;
